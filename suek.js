var Er=(i,t,e)=>i<t?t:i>e?e:i,An=(i,t,e)=>i+(t-i)*e,ei=(i,t,e)=>{let n=Er((e-i)/(t-i),0,1);return n*n*(3-2*n)},ni=(i,t)=>{let e=Math.imul(i,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296},Ps=(i,t)=>{let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=s*s*(3-2*s),a=r*r*(3-2*r);return An(An(ni(e,n),ni(e+1,n),o),An(ni(e,n+1),ni(e+1,n+1),o),a)*2-1};var bd=(i,t,e,n)=>{let s=n[0]-e[0],r=n[1]-e[1],o=Er(((i-e[0])*s+(t-e[1])*r)/(s*s+r*r),0,1),a=i-e[0]-s*o,c=t-e[1]-r*o;return Math.sqrt(a*a+c*c)},Ki=(i,t,e)=>{let n=1e9;for(let s=1;s<e.length;s++){let r=bd(i,t,e[s-1],e[s]);r<n&&(n=r)}return n},wi=(i,t,e=6)=>{let n=[],s=i.length,r=o=>t?i[(o+s)%s]:i[Er(o,0,s-1)];for(let o=0;o<(t?s:s-1);o++){let a=r(o-1),c=r(o),l=r(o+1),h=r(o+2);for(let u=0;u<e;u++){let d=u/e,f=d*d,p=f*d;n.push([0,1].map(x=>.5*(2*c[x]+(l[x]-a[x])*d+(2*a[x]-5*c[x]+4*l[x]-h[x])*f+(3*c[x]-a[x]-3*l[x]+h[x])*p)))}}return n.push(t?n[0].slice():i[s-1].slice()),n},Ar=([i,t])=>[-i,-t],Ji=([i,t])=>[-t,i],Is=(i,t,e)=>{for(let n=0;n<t;n++)i=e(i);return i};function Sd(){let t=[{l:wi([[-118,-18],[-101,-58],[-56,-78],[-4,-72],[50,-82],[99,-64],[121,-18],[117,32],[84,68],[32,61],[-20,73],[-74,65],[-111,28]],1,5),w:13},{l:wi([[-101,-58],[-130,-92],[-150,-140],[-196,-170]],0),w:13},{l:wi([[50,-82],[64,-120],[60,-160],[76,-196]],0),w:9},{l:wi([[121,-18],[150,-34],[170,-28],[196,-44]],0),w:9},{l:wi([[84,68],[104,104],[98,150],[112,196]],0),w:15}],e=[{x:-4,z:-72,l:36,d:1},{x:119,z:8,l:36,d:0},{x:-20,z:73,l:36,d:1},{x:-116,z:6,l:36,d:0},{x:62,z:-138,l:28,d:0},{x:102,z:128,l:40,d:0}],n=[[[-104,6],[-60,4],[-6,2],[60,6],[107,8]],[[-4,-60],[-6,2],[-20,60]],[[-4,-86],[-10,-120],[-22,-150]],[[131,8],[150,30],[156,70]],[[-20,86],[-30,116],[-40,150]],[[-129,6],[-150,10],[-160,40]],[[-10,-120],[40,-138],[62,-138],[110,-132],[140,-100]],[[-30,116],[30,130],[80,128],[124,128],[150,110],[156,70]],[[-22,-150],[-80,-150],[-110,-120]]],s=wi([[-98,-16],[-84,-44],[-50,-61],[-4,-56],[46,-65],[84,-50],[102,-14],[98,26],[74,50],[32,45],[-20,56],[-68,49],[-93,22]],1,5);return{name:"\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32",R:t,bridges:e,fords:[],roads:n,wall:s,gates:[[-4,-57],[101,8],[-20,56],[-97,6]],bases:[{x:-8,z:18,c:1},{x:-62,z:-22,c:1},{x:62,z:-24,c:1},{x:-22,z:-158},{x:152,z:82},{x:-156,z:52}],mounds:[[-150,-60,20,2.4],[20,-168,22,2.2],[160,-110,22,2.6],[40,160,22,2.4],[-110,140,24,2.6]],pts:[[-64,28,"na"],[52,26,"mai"],[-70,-110,"na"],[36,-112,"mai"],[156,14,"na"],[60,102,"na"],[-86,108,"mai"],[-160,-14,"mai"],[130,-86,"na"]],ruins:[["san",-38,-30,1],["prang",30,-34,1],["viharn",9,-34,.82],["chedi",74,24,.8],["prang",-162,96,1.15],["chedi",70,-170,1],["viharn",150,-150,1],["chedi",14,150,.9]],nz:r=>Ps(r[0],r[1])}}function wd(){let i=wi([[0,0],[16,-34],[22,-70],[4,-112],[-14,-150],[-8,-200]],0),t=i.slice().reverse().map(Ar).slice(0,-1).reverse(),e=[...i.slice().reverse(),...i.map(Ar).slice(1)],n=a=>[...a,...a.map(Ar)],s=a=>[...a,...a.map(c=>[...Ar(c),...c.slice(2)])],r=a=>[...a,...a.map(c=>[c[0],-c[1],-c[2],c[3]])],o=[[[-132,44],[-80,30],[-18,0],[18,0]],[[-132,44],[-110,-30],[-70,-90],[-24,-112],[6,-112]],[[-80,30],[-60,84],[-28,112]]];return{name:"\u0E2A\u0E2D\u0E07\u0E1D\u0E31\u0E48\u0E07\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",R:[{l:e,w:14}],bridges:[{x:0,z:0,l:42,d:0}],fords:[[4,-112,13],[-4,112,13]],roads:[...o,...o.map(a=>a.map(Ar))],bases:[{x:-140,z:48},{x:140,z:-48},{x:-140,z:-70},{x:140,z:70}],mounds:s([[-70,-20,22,2.4],[-60,150,24,2.4],[-160,-140,24,2.4]]),pts:s([[-92,-6,"na"],[-48,60,"mai"],[-72,-122,"na"],[-120,120,"mai"]]),ruins:r([["prang",-46,-56,1],["chedi",-104,86,.8]]),sym:2,nz:a=>(Ps(a[0],a[1])+Ps(-a[0],-a[1]))*.7}}function Td(){let i=[],t=[[52,0],[48,22],[36.8,36.8],[22,48]];for(let a=0;a<4;a++)for(let c of t)i.push(Is(c,a,Ji));i.push(i[0]);let e=[[52,0],[90,6],[130,-6],[200,0]],n=[0,1,2,3].map(a=>({l:wi(e.map(c=>Is(c,a,Ji)),0),w:10})),s=a=>[0,1,2,3].flatMap(c=>a.map(l=>[...Is([l[0],l[1]],c,Ji),...l.slice(2)])),r=[[[128,-128],[80,-80],[37,-37],[14,-14]],[[128,-128],[134,-60],[132,-6],[134,60]],[[128,-128],[100,-60],[90,-20]]],o=[0,1,2,3].flatMap(a=>r.map(c=>c.map(l=>Is(l,a,Ji))));return{name:"\u0E2A\u0E35\u0E48\u0E17\u0E31\u0E1E\u0E01\u0E25\u0E32\u0E07\u0E1A\u0E36\u0E07",R:[{l:i,w:12},...n],bridges:[0,1,2,3].map(a=>{let c=Is([132,-5],a,Ji);return{x:c[0],z:c[1],l:32,d:a%2?0:1}}),fords:s([[36.8,-36.8,12]]),roads:o,bases:[[-134,134],[134,-134],[134,134],[-134,-134]].map(a=>({x:a[0],z:a[1]})),mounds:s([[84,-140,20,2.4],[70,-44,14,1.8]]),pts:[...s([[86,-104,"na"],[166,-60,"mai"]]),[14,-14,"tha"],[-14,14,"tha"]],ruins:[["prang",0,0,1.1],...[0,1,2,3].map(a=>["chedi",...Is([110,-34],a,Ji),.7])],sym:4,nz:a=>{let c=0;for(let l=0;l<4;l++)c+=Ps(a[0],a[1]),a=Ji(a);return c*.5}}}var Ad={isle:Sd,banks:wd,four:Td},Cr={isle:{n:"\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32",d:"\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E25\u0E32\u0E07\u0E40\u0E01\u0E32\u0E30 \u0E21\u0E35\u0E01\u0E33\u0E41\u0E1E\u0E07\u0E41\u0E25\u0E30\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E25\u0E49\u0E2D\u0E21",max:6},banks:{n:"\u0E2A\u0E2D\u0E07\u0E1D\u0E31\u0E48\u0E07\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32",d:"\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E04\u0E31\u0E48\u0E19\u0E01\u0E25\u0E32\u0E07 \u0E02\u0E49\u0E32\u0E21\u0E44\u0E14\u0E49\u0E17\u0E35\u0E48\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E41\u0E25\u0E30\u0E2B\u0E32\u0E14\u0E15\u0E37\u0E49\u0E19",max:4},four:{n:"\u0E2A\u0E35\u0E48\u0E17\u0E31\u0E1E\u0E01\u0E25\u0E32\u0E07\u0E1A\u0E36\u0E07",d:"\u0E2A\u0E35\u0E48\u0E04\u0E48\u0E32\u0E22\u0E2A\u0E35\u0E48\u0E21\u0E38\u0E21 \u0E41\u0E22\u0E48\u0E07\u0E40\u0E01\u0E32\u0E30\u0E01\u0E25\u0E32\u0E07\u0E1A\u0E36\u0E07",max:4}},tc={};function Zh(i){if(tc[i])return tc[i];let t=Ad[i](),e=129,n=new Float32Array(e*e),s=new Float32Array(e*e),r=new Float32Array(e*e),o=new Float32Array(e*e),a=[...t.bases.map(p=>[p.x,p.z,p.c?26:34]),...t.pts.map(p=>[p[0],p[1],10]),...t.ruins.map(p=>[p[1],p[2],(p[0]==="san"?24:17)*p[3]])];for(let p=0;p<e;p++)for(let x=0;x<e;x++){let g=x*3-192,m=p*3-192,b=p*e+x,y=(L,D)=>t.nz([g/L+D,m/L+(t.sym?D:D*1.7)]),_=(L,D)=>t.sym?t.nz([g/L,m/L]):Ps(g/L+D,m/L-D),I=1.55+.4*_(58,11)+.2*_(19,5),C=ei(.02,.22,_(66,31))*1;I=An(I,.74+.05*_(9,3),C);let P=C;for(let L of t.mounds){let D=g-L[0],G=m-L[1],B=Math.sqrt(D*D+G*G);I+=L[3]*(1-ei(0,L[2],B)),P*=ei(L[2]*.6,L[2]*1.1,B)}for(let L of a){let D=g-L[0],G=m-L[1],B=1-ei(L[2],L[2]+12,Math.sqrt(D*D+G*G));I=An(I,Math.max(I,2.25),B),P*=1-B}if(t.wall){let L=Ed(g,m,t.wall)?ei(0,10,Ki(g,m,t.wall)):0;I=An(I,Math.max(I,2),L*.9),P*=1-L*.75}let T=1e9;for(let L of t.roads){let D=Ki(g,m,L);D<T&&(T=D)}let M=1-ei(2.4,7,T);I=An(I,Math.max(I,2.2),M),P*=1-M;let v=-1e9;for(let L of t.R){let D=L.w-Ki(g,m,L.l);D>v&&(v=D)}let E=0;for(let L of t.fords){let D=g-L[0],G=m-L[1];E=Math.max(E,1-ei(L[2]*.6,L[2],Math.sqrt(D*D+G*G)))}let N=ei(-4.5,4.5,v);I=An(I,An(-4.2,-.28,E),N),P*=1-N,n[b]=I,s[b]=1-ei(1.6,3.4,T),s[b]*=1-N,r[b]=P,o[b]=N}let c=new Float32Array(16384),l=new Uint8Array(16384),h=new Uint8Array(16384),u=new Uint8Array(16384);for(let p=0;p<128;p++)for(let x=0;x<128;x++){let g=p*e+x,m=p*128+x;c[m]=(n[g]+n[g+1]+n[g+e]+n[g+e+1])/4,u[m]=(o[g]+o[g+1]+o[g+e]+o[g+e+1])/4>.5?1:0,(x<2||p<2||x>125||p>125)&&(l[m]=1)}let d=p=>[(p%128+.5)*3-192,(Math.floor(p/128)+.5)*3-192];for(let p=0;p<16384;p++){let[x,g]=d(p);for(let m of t.bridges){let b=m.d?g-m.z:x-m.x,y=m.d?x-m.x:g-m.z;Math.abs(b)<=m.l/2+1&&Math.abs(y)<=4.6&&(h[p]=1)}if(t.wall&&Ki(x,g,t.wall)<2.2){let m=0;for(let b of t.gates){let y=x-b[0],_=g-b[1];y*y+_*_<72&&(m=1)}m||(l[p]=1)}for(let m of t.ruins){let b=m[0]==="san"?[19,8]:m[0]==="viharn"?[9,6.5]:[8,8];Math.abs(x-m[1])<b[0]*m[3]&&Math.abs(g-m[2])<b[1]*m[3]&&(l[p]=2)}}let f=[];for(let p=0;p<64;p++)for(let x=0;x<64;x++){let g=ni(x*7+3,p*13+1),m=(x+.5+(ni(x,p)-.5)*.9)*6-192,b=(p+.5+(ni(p,x+99)-.5)*.9)*6-192,y=Math.round((b+192)/3)*e+Math.round((m+192)/3);if(s[y]>.02||o[y]>.35||n[y]<.95||Math.abs(m)>189||Math.abs(b)>189)continue;let _=0;for(let C of a){let P=m-C[0],T=b-C[1];P*P+T*T<(C[2]+2)*(C[2]+2)&&(_=1)}if(t.wall&&Ki(m,b,t.wall)<4&&(_=1),_)continue;Ps(m/34+7,b/34-3)+.18+(o[y]>.02?.35:0)>g*1.25&&f.push([m,b,ni(x+500,p),ni(x,p+500)])}return tc[i]={id:i,...t,h:n,road:s,padi:r,riv:o,cell:c,blk:l,brg:h,rvc:u,trees:f,V:e}}function Ed(i,t,e){let n=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let o=e[s],a=e[r];o[1]>t!=a[1]>t&&i<(a[0]-o[0])*(t-o[1])/(a[1]-o[1])+o[0]&&(n=!n)}return n}function De(i,t,e){let n=i.V,s=Er((t+192)/3,0,128-.001),r=Er((e+192)/3,0,128-.001),o=Math.floor(s),a=Math.floor(r),c=a*n+o,l=s-o,h=r-a;return An(An(i.h[c],i.h[c+1],l),An(i.h[c+n],i.h[c+n+1],l),h)}var hn=.1,re=64,ji=384/re,ii=(i,t,e)=>i<t?t:i>e?e:i,$n=Math.sqrt,bt={dab:{n:"\u0E17\u0E2B\u0E32\u0E23\u0E14\u0E32\u0E1A",c:"i",m:0,hp:95,d:11,cd:10,r:1.9,sp:4.2,si:26,rad:.8,cost:[50,0],pop:1,t:70,vs:{s:1.5,B:.55},d1:"\u0E16\u0E39\u0E01 \u0E41\u0E02\u0E47\u0E07\u0E41\u0E23\u0E07 \u0E0A\u0E19\u0E30\u0E17\u0E2B\u0E32\u0E23\u0E2B\u0E2D\u0E01"},hok:{n:"\u0E17\u0E2B\u0E32\u0E23\u0E2B\u0E2D\u0E01",c:"s",m:0,hp:80,d:9,cd:11,r:2.7,sp:4,si:26,rad:.8,cost:[45,10],pop:1,t:75,vs:{h:2.4,e:3.8,B:.45},d1:"\u0E0A\u0E19\u0E30\u0E0A\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E21\u0E49\u0E32"},tha:{n:"\u0E1E\u0E25\u0E18\u0E19\u0E39",c:"a",m:0,hp:54,d:11,cd:14,r:24,sp:4.1,si:30,rad:.8,cost:[40,30],pop:1,t:85,vs:{s:1.35,e:.55,B:.18},ar:"arw",d1:"\u0E22\u0E34\u0E07\u0E44\u0E01\u0E25 \u0E22\u0E34\u0E07\u0E02\u0E49\u0E32\u0E21\u0E19\u0E49\u0E33\u0E44\u0E14\u0E49"},mo:{n:"\u0E2B\u0E21\u0E2D\u0E2B\u0E25\u0E27\u0E07",c:"a",m:0,hp:60,d:0,cd:10,r:8,sp:4.2,si:24,rad:.8,cost:[70,20],pop:1,t:110,vs:{},lv:2,d1:"\u0E23\u0E31\u0E01\u0E29\u0E32\u0E17\u0E2B\u0E32\u0E23\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E43\u0E01\u0E25\u0E49"},ma:{n:"\u0E21\u0E49\u0E32\u0E40\u0E23\u0E47\u0E27",c:"h",m:0,hp:125,d:15,cd:10,r:2.4,sp:8.6,si:42,rad:1.3,cost:[80,25],pop:2,t:110,vs:{a:2,g:2.2,B:.5},d1:"\u0E40\u0E23\u0E47\u0E27\u0E17\u0E35\u0E48\u0E2A\u0E38\u0E14 \u0E0A\u0E19\u0E30\u0E18\u0E19\u0E39\u0E41\u0E25\u0E30\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48"},chang:{n:"\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01",c:"e",m:1,hp:600,d:42,cd:19,r:3.8,sp:3.3,si:30,rad:2.3,cost:[230,80],pop:5,t:260,vs:{B:1.7,s:.5,i:.85},spl:3,lv:2,d1:"\u0E1E\u0E25\u0E31\u0E07\u0E21\u0E32\u0E01 \u0E25\u0E38\u0E22\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E44\u0E14\u0E49 \u0E41\u0E1E\u0E49\u0E17\u0E2B\u0E32\u0E23\u0E2B\u0E2D\u0E01"},puen:{n:"\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48",c:"g",m:0,hp:110,d:80,cd:52,r:50,mn:9,sp:2.4,si:26,rad:1.6,cost:[90,190],pop:4,t:260,vs:{B:2.8,e:1,b:1.4,i:.36,s:.36,a:.4,h:.45},spl:3.2,ar:"bal",lv:3,d1:"\u0E22\u0E34\u0E07\u0E44\u0E01\u0E25\u0E21\u0E32\u0E01 \u0E40\u0E2B\u0E21\u0E32\u0E30\u0E23\u0E37\u0E49\u0E2D\u0E04\u0E48\u0E32\u0E22 \u0E0A\u0E49\u0E32\u0E41\u0E25\u0E30\u0E1A\u0E2D\u0E1A\u0E1A\u0E32\u0E07"},ruea:{n:"\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A",c:"b",m:2,hp:340,d:34,cd:27,r:36,sp:6.4,si:38,rad:2.6,cost:[80,150],pop:3,t:200,vs:{B:1.5,b:1.2},spl:2.2,ar:"bal",lv:2,d1:"\u0E41\u0E25\u0E48\u0E19\u0E43\u0E19\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33 \u0E2B\u0E19\u0E49\u0E32\u0E19\u0E49\u0E33\u0E41\u0E25\u0E48\u0E19\u0E40\u0E02\u0E49\u0E32\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32\u0E44\u0E14\u0E49"},kw:{n:"\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E02\u0E49\u0E32\u0E27",c:"i",m:0,hp:260,d:0,cd:10,r:1,sp:2.5,si:20,rad:1.7,cost:[0,0],pop:0,t:10,vs:{},d1:"\u0E04\u0E38\u0E49\u0E21\u0E01\u0E31\u0E19\u0E43\u0E2B\u0E49\u0E16\u0E36\u0E07\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32"}},kt={hq:{n:"\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32",w:5,h:5,hp:2800,cost:[600,600],t:600,si:44,d1:"\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E02\u0E2D\u0E07\u0E04\u0E48\u0E32\u0E22 \u0E40\u0E2A\u0E35\u0E22\u0E41\u0E25\u0E49\u0E27\u0E41\u0E1E\u0E49"},yung:{n:"\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27",w:3,h:3,hp:620,cost:[0,70],t:110,si:20,max:8,d1:"\u0E44\u0E14\u0E49\u0E02\u0E49\u0E32\u0E27\u0E40\u0E1E\u0E34\u0E48\u0E21 \u0E41\u0E25\u0E30\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E17\u0E2B\u0E32\u0E23\u0E44\u0E14\u0E49\u0E2D\u0E35\u0E01 9 \u0E04\u0E19"},fuek:{n:"\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23",w:4,h:4,hp:950,cost:[0,110],t:150,si:24,tr:["dab","hok","tha","mo"],d1:"\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E23\u0E32\u0E1A \u0E1E\u0E25\u0E18\u0E19\u0E39 \u0E41\u0E25\u0E30\u0E2B\u0E21\u0E2D\u0E2B\u0E25\u0E27\u0E07"},pom:{n:"\u0E1B\u0E49\u0E2D\u0E21\u0E1B\u0E37\u0E19",w:2,h:2,hp:1050,cost:[20,140],t:170,si:36,d:40,cd:30,r:33,spl:2,vs:{B:.5},max:8,d1:"\u0E22\u0E34\u0E07\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E17\u0E35\u0E48\u0E40\u0E02\u0E49\u0E32\u0E43\u0E01\u0E25\u0E49\u0E40\u0E2D\u0E07"},pha:{n:"\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E0A\u0E49\u0E32\u0E07",w:5,h:4,hp:1200,cost:[60,180],t:220,si:24,tr:["ma","chang"],lv:2,d1:"\u0E1D\u0E36\u0E01\u0E21\u0E49\u0E32\u0E40\u0E23\u0E47\u0E27\u0E41\u0E25\u0E30\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01"},uthu:{n:"\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D",w:4,h:4,hp:1e3,cost:[20,170],t:200,si:26,tr:["ruea"],lv:2,wat:1,d1:"\u0E15\u0E48\u0E2D\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A \u0E15\u0E49\u0E2D\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E23\u0E34\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33"},lo:{n:"\u0E42\u0E23\u0E07\u0E2B\u0E25\u0E48\u0E2D\u0E1B\u0E37\u0E19",w:4,h:3,hp:900,cost:[60,220],t:240,si:22,tr:["puen"],lv:3,d1:"\u0E2B\u0E25\u0E48\u0E2D\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48"}},Mo=[null,null,[150,180,300],[260,320,450]],Us={na:{n:"\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32",g:[56,0]},mai:{n:"\u0E25\u0E32\u0E19\u0E44\u0E21\u0E49",g:[0,56]},tha:{n:"\u0E17\u0E48\u0E32\u0E19\u0E49\u0E33",g:[40,40]}},Jh=[["dry",2100],["rise",300],["flood",1050],["fall",300]],Ls=6,Cd=1.72,Qi=[{n:"\u0E2B\u0E31\u0E14\u0E40\u0E25\u0E48\u0E19",inc:.62,ev:60,w:[8,14],mx:26,gr:.5},{n:"\u0E1B\u0E01\u0E15\u0E34",inc:.9,ev:32,w:[12,24],mx:46,gr:.75},{n:"\u0E02\u0E38\u0E19\u0E28\u0E36\u0E01",inc:1.15,ev:18,w:[16,36],mx:70,gr:1}],Dv=Object.keys(bt),Nv=Object.keys(kt),Kh=[1,1,0,-1,-1,-1,0,1],jh=[0,1,1,1,0,-1,-1,-1],Ne=(i,t)=>ii(Math.floor((t+192)/3),0,127)*128+ii(Math.floor((i+192)/3),0,127),Ti=i=>(i%128+.5)*3-192,Ai=i=>(Math.floor(i/128)+.5)*3-192,bo=class{constructor(t){this.o=t,this.M=Zh(t.map),this.t=0,this.rs=t.seed|0||1,this.id=1,this.U=[],this.B=[],this.S=[],this.ev=[],this.over=null,this.ver=1,this.P=t.players.map((e,n)=>({i:n,n:e.n,tm:e.tm,ai:e.ai==null?-1:e.ai,nat:e.nat?1:0,col:e.col,r:e.r==null?260:e.r,w:e.w==null?260:e.w,lv:e.lv||1,up:0,out:0,ret:0,kil:0,mk:0,A:{}})),this.pts=this.M.pts.map((e,n)=>({i:n,x:e[0],z:e[1],k:e[2],o:-1,by:-1,pg:0})),this.sea=0,this.st=0,this.wl=0,this.bl=new Uint8Array(16384),this.init(),t.setup?t.setup(this):this.P.forEach((e,n)=>{let s=this.M.bases[t.players[n].base==null?n:t.players[n].base];this.camp(e.i,s.x,s.z)}),this.vis()}init(){let t=this.M;this.F=new Map,this.byId=new Map;for(let e of this.U)this.byId.set(e.id,e);for(let e of this.B)this.byId.set(e.id,e);this.teams=[...new Set(this.P.map(e=>e.tm))].sort((e,n)=>e-n),this.V={};for(let e of this.teams)this.V[e]=new Uint8Array(re*re).fill(1);this.pass=[new Uint8Array(16384),new Uint8Array(16384),new Uint8Array(16384)],this.reblock()}rnd(){let t=this.rs=this.rs+1831565813|0,e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}get W(){return this.wl/Ls*Cd}reblock(){this.ver++,this.F.clear(),this.bl.fill(0);for(let n of this.B)for(let s=0;s<n.h;s++)for(let r=0;r<n.w;r++)this.bl[(n.cz+s)*128+n.cx+r]=1;let t=this.M,e=this.W;for(let n=0;n<16384;n++){let s=t.blk[n]||this.bl[n],r=e-t.cell[n],o=t.brg[n];this.pass[0][n]=s?0:o||r<.5?1:r<1.5&&!t.rvc[n]?6:r<.55?2:0,this.pass[1][n]=s?0:o||r<.4?1:r<1.75?2:0,this.pass[2][n]=s?0:r>.8||o?1:t.cell[n]<1.35&&!s?60:0}}near(t,e,n=26,s){let r=this.pass[t],o=u=>r[u]&&(t!==2||r[u]===1);if(o(e))return e;let a=e%128,c=Math.floor(e/128),l=-1,h=1e9;for(let u=1;u<n;u++){for(let d=-u;d<=u;d++)for(let f=-u;f<=u;f++){if(Math.abs(f)!==u&&Math.abs(d)!==u)continue;let p=a+f,x=c+d;if(p<0||x<0||p>=128||x>=128)continue;let g=x*128+p;o(g)&&f*f+d*d<h&&(h=f*f+d*d,l=g)}if(l>=0&&u*u>=h*.5)return l}return l}field(t,e){let n=t*128*128+e,s=this.F.get(n);if(s)return s;this.F.size>90&&this.F.delete(this.F.keys().next().value);let r=this.pass[t],o=new Int32Array(16384).fill(1<<29);s=new Uint8Array(16384).fill(255);let a=512,c=Array.from({length:a},()=>[]),l=1,h=0;for(o[e]=0,c[0].push(e),s[e]=8;l>0;){let u=c[h%a];if(!u.length){h++;continue}let d=u.pop();if(l--,o[d]!==h)continue;let f=d%128,p=(d-f)/128;for(let x=0;x<8;x++){let g=f+Kh[x],m=p+jh[x];if(g<0||m<0||g>=128||m>=128)continue;let b=m*128+g,y=r[b];if(!y||x&1&&(!r[p*128+g]||!r[m*128+f]))continue;let _=h+(x&1?7:5)*Math.min(y,60);_<o[b]&&(o[b]=_,s[b]=(x+4)%8,c[_%a].push(b),l++)}}return this.F.set(n,s),s}clear(t,e,n,s,r){let o=s-e,a=r-n,c=$n(o*o+a*a),l=Math.ceil(c/1.5),h=this.pass[t],u=h[Ne(e,n)]||9;for(let d=1;d<=l;d++){let f=h[Ne(e+o*d/l,n+a*d/l)];if(!f||f>u+1)return!1}return!0}camp(t,e,n){let s=this.build(t,"hq",Math.floor((e+192)/3)-2,Math.floor((n+192)/3)-2,1),r=e<0?1:-1;for(let o=0;o<4;o++)this.unit(t,"dab",e+r*(10+o*2),n+9);for(let o=0;o<2;o++)this.unit(t,"tha",e+r*(11+o*3),n+12);return s}unit(t,e,n,s){let r=bt[e],o=this.near(r.m,Ne(n,s));this.pass[r.m][Ne(n,s)]!==1&&o>=0&&(n=Ti(o),s=Ai(o));let a={id:this.id++,o:t,k:e,x:n,z:s,hx:0,hz:1,hp:r.hp,cd:0,or:"",tx:n,tz:s,gx:n,gz:s,tg:0,ax:n,az:s,mv:0,at:0,stk:0,hold:0};return this.U.push(a),this.byId.set(a.id,a),a}build(t,e,n,s,r){let o=kt[e],a={id:this.id++,o:t,k:e,bld:1,cx:n,cz:s,w:o.w,h:o.h,x:(n+o.w/2)*3-192,z:(s+o.h/2)*3-192,hp:r?o.hp:o.hp*.1,pg:r?o.t:0,q:[],qt:0,rx:null,rz:null,cd:0,tg:0,hit:-99};this.B.push(a),this.byId.set(a.id,a),this.reblock();for(let c of this.U)if(!this.pass[bt[c.k].m][Ne(c.x,c.z)]){let l=this.near(bt[c.k].m,Ne(c.x,c.z));l>=0&&(c.x=Ti(l),c.z=Ai(l))}return a}done(t){return t.pg>=kt[t.k].t}pop(t){let e=0;for(let n of this.U)n.o===t&&(e+=bt[n.k].pop);for(let n of this.B)if(n.o===t)for(let s of n.q)e+=bt[s].pop;return e}cap(t){let e=20;for(let n of this.B)n.o===t&&n.k==="yung"&&this.done(n)&&(e+=9);return Math.min(80,e)}inc(t){let e=112,n=80;for(let o of this.B)o.o===t&&o.k==="yung"&&this.done(o)&&(e+=22);for(let o of this.pts)o.o===t&&(e+=Us[o.k].g[0],n+=Us[o.k].g[1]);let s=this.P[t].ai,r=s>=0?Qi[s].inc:1;return[e*r,n*r]}cnt(t,e){let n=0;for(let s of this.B)s.o===t&&s.k===e&&n++;return n}can(t,e,n,s){let r=kt[e],o=this.P[t],a=this.M;if(!r||!o||e==="hq"&&this.cnt(t,"hq"))return"\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49";if((r.lv||1)>o.lv)return"\u0E15\u0E49\u0E2D\u0E07\u0E22\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E01\u0E48\u0E2D\u0E19";if(r.max&&this.cnt(t,e)>=r.max)return"\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E04\u0E23\u0E1A\u0E08\u0E33\u0E19\u0E27\u0E19\u0E41\u0E25\u0E49\u0E27";if(o.r<r.cost[0])return"\u0E02\u0E49\u0E32\u0E27\u0E44\u0E21\u0E48\u0E1E\u0E2D";if(o.w<r.cost[1])return"\u0E44\u0E21\u0E49\u0E44\u0E21\u0E48\u0E1E\u0E2D";if(n<3||s<3||n+r.w>125||s+r.h>125)return"\u0E43\u0E01\u0E25\u0E49\u0E02\u0E2D\u0E1A\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B";let c=(n+r.w/2)*3-192,l=(s+r.h/2)*3-192,h=0;for(let d of this.B)if(d.o===t&&this.done(d)){let f=d.x-c,p=d.z-l;f*f+p*p<(d.k==="hq"?3600:1300)&&(h=1)}if(!h)return"\u0E44\u0E01\u0E25\u0E04\u0E48\u0E32\u0E22\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B";let u=0;for(let d=-1;d<=r.h;d++)for(let f=-1;f<=r.w;f++){let p=(s+d)*128+n+f,x=f>=0&&d>=0&&f<r.w&&d<r.h;if(this.bl[p])return"\u0E15\u0E34\u0E14\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E2D\u0E37\u0E48\u0E19";if(x&&(a.blk[p]||a.brg[p]||a.rvc[p]))return"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E19\u0E35\u0E49\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49";if(x&&a.cell[p]<.5)return"\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E15\u0E48\u0E33\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B"}for(let d of this.pts){let f=d.x-c,p=d.z-l;if(f*f+p*p<100)return"\u0E43\u0E01\u0E25\u0E49\u0E18\u0E07\u0E40\u0E01\u0E34\u0E19\u0E44\u0E1B"}for(let d of this.U)if(d.o!==t){let f=d.x-c,p=d.z-l;if(f*f+p*p<60&&this.P[d.o].tm!==o.tm)return"\u0E21\u0E35\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E23\u0E07\u0E19\u0E35\u0E49"}if(r.wat){for(let d=-4;d<r.h+4;d++)for(let f=-4;f<r.w+4;f++){let p=n+f,x=s+d;p>=0&&x>=0&&p<128&&x<128&&a.rvc[x*128+p]&&a.cell[x*128+p]<-1&&u++}if(u<6)return"\u0E15\u0E49\u0E2D\u0E07\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E34\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33"}return""}cmd(t,e){let n=this.P[t];if(!n||n.out||this.over||!e)return;let s=a=>typeof a=="number"&&isFinite(a),r=()=>Array.isArray(e.u)?e.u.slice(0,120).map(a=>this.byId.get(a)).filter(a=>a&&!a.bld&&a.o===t):[],o=()=>{let a=this.byId.get(e.b);return a&&a.bld&&a.o===t?a:null};if(e.t==="mv"&&s(e.x)&&s(e.z))this.move(r(),ii(e.x,-184,184),ii(e.z,-184,184),e.a?1:0);else if(e.t==="at"){let a=this.byId.get(e.g);if(a&&this.P[a.o].tm!==n.tm)for(let c of r())bt[c.k].d&&(c.or="at",c.tg=a.id,c.hold=0)}else if(e.t==="st")for(let a of r())a.or="",a.tg=0,a.ax=a.x,a.az=a.z,a.hold=e.h?1:0;else if(e.t==="bd"&&kt[e.k]&&Number.isInteger(e.x)&&Number.isInteger(e.z)){if(!this.can(t,e.k,e.x,e.z)){let a=kt[e.k];n.r-=a.cost[0],n.w-=a.cost[1];let c=this.build(t,e.k,e.x,e.z);this.ev.push({e:"bst",id:c.id,o:t})}}else if(e.t==="tr"&&bt[e.k]){let a=o(),c=bt[e.k];if(a&&this.done(a)&&kt[a.k].tr&&kt[a.k].tr.includes(e.k)&&(c.lv||1)<=n.lv)for(let l=0;l<ii(e.n|0,1,5)&&!(a.q.length>=6||n.r<c.cost[0]||n.w<c.cost[1]||this.pop(t)+c.pop>this.cap(t));l++)n.r-=c.cost[0],n.w-=c.cost[1],a.q.push(e.k)}else if(e.t==="ca"){let a=o();if(a&&a.q.length){let c=a.q.pop();n.r+=bt[c].cost[0],n.w+=bt[c].cost[1],a.q.length||(a.qt=0)}}else if(e.t==="ra"&&s(e.x)&&s(e.z)){let a=o();a&&(a.rx=ii(e.x,-184,184),a.rz=ii(e.z,-184,184))}else if(e.t==="up"){let a=n.lv+1,c=Mo[a];c&&!n.up&&n.r>=c[0]&&n.w>=c[1]&&this.cnt(t,"hq")&&(n.r-=c[0],n.w-=c[1],n.up=c[2])}else if(e.t==="fx"){let a=o(),c=a&&kt[a.k];a&&this.done(a)&&a.hp<c.hp&&n.w>=30&&!a.fx&&(n.w-=30,a.fx=100)}else if(e.t==="ex"){let a=e.k==="w"?"w":"r",c=a==="w"?"r":"w";n[a]>=100&&(n[a]-=100,n[c]=Math.min(3e3,n[c]+70))}else e.t==="_ai"?n.ai=e.v:e.t==="gg"&&this.lose(t)}move(t,e,n,s){if(!t.length)return;let r=[[],[],[]];for(let o of t)r[bt[o.k].m].push(o);for(let o=0;o<3;o++){let a=r[o];if(!a.length)continue;let c=this.near(o,Ne(e,n),40);if(c<0)continue;let l=this.pass[o][Ne(e,n)]===1,h=l?e:Ti(c),u=l?n:Ai(c),d=0,f=0,p=0;for(let I of a)d+=I.x,f+=I.z,p=Math.max(p,bt[I.k].rad);d/=a.length,f/=a.length;let x=h-d,g=u-f,m=$n(x*x+g*g);m<1&&(x=0,g=1,m=1),x/=m,g/=m;let b=Math.max(1,Math.ceil($n(a.length*2.2))),y=p*2+.9,_=I=>bt[I.k].r>5||I.k==="mo"?1:0;a.sort((I,C)=>_(I)-_(C)||bt[C.k].hp-bt[I.k].hp||I.id-C.id),a.forEach((I,C)=>{let P=Math.floor(C/b),T=Math.min(b,a.length-P*b),M=(C%b-(T-1)/2)*y,v=-P*y,E=h+x*v-g*M,N=u+g*v+x*M;(this.pass[o][Ne(E,N)]!==1||!this.clear(o,h,u,E,N))&&(E=h,N=u),I.or=s?"am":"mv",I.tx=E,I.tz=N,I.gx=h,I.gz=u,I.tg=0,I.stk=0,I.hold=0})}}lose(t){let e=this.P[t];if(!e.out){e.out=1;for(let n of this.U)n.o===t&&n.hp>0&&(n.hp=0);for(let n of this.B)n.o===t&&n.hp>0&&(n.hp=0);this.ev.push({e:"out",o:t}),this.chk()}}chk(){if(this.over||this.o.noWin)return;let t=[...new Set(this.P.filter(e=>!e.out).map(e=>e.tm))];t.length<=1&&(this.over={tm:t.length?t[0]:-1,t:this.t})}foe(t,e){return this.P[t].tm!==this.P[e].tm}seen(t,e,n){return this.V[t][ii(Math.floor((n+192)/ji),0,re-1)*re+ii(Math.floor((e+192)/ji),0,re-1)]===2}vis(){for(let e of this.teams){let n=this.V[e];for(let s=0;s<n.length;s++)n[s]===2&&(n[s]=1)}let t=(e,n,s,r)=>{let o=this.V[e],a=Math.floor((n+192)/ji),c=Math.floor((s+192)/ji),l=Math.ceil(r/ji),h=(r/ji+.4)*(r/ji+.4);for(let u=-l;u<=l;u++)for(let d=-l;d<=l;d++){if(d*d+u*u>h)continue;let f=a+d,p=c+u;f>=0&&p>=0&&f<re&&p<re&&(o[p*re+f]=2)}};for(let e of this.U)t(this.P[e.o].tm,e.x,e.z,bt[e.k].si);for(let e of this.B)t(this.P[e.o].tm,e.x,e.z,kt[e.k].si);for(let e of this.pts)e.o>=0&&t(this.P[e.o].tm,e.x,e.z,20)}grid(){let t=this.G=new Map;for(let e of this.U){let n=Math.floor((e.z+192)/8)*64+Math.floor((e.x+192)/8),s=t.get(n);s||t.set(n,s=[]),s.push(e)}}around(t,e,n,s){let r=Math.floor((t-n+192)/8),o=Math.floor((t+n+192)/8),a=Math.floor((e-n+192)/8),c=Math.floor((e+n+192)/8);for(let l=a;l<=c;l++)for(let h=r;h<=o;h++){let u=this.G.get(l*64+h);if(u)for(let d of u)s(d)}}dist(t,e){if(!e.bld){let a=e.x-t.x,c=e.z-t.z;return $n(a*a+c*c)-bt[e.k].rad*.7}let n=e.w*3/2,s=e.h*3/2,r=Math.max(0,Math.abs(t.x-e.x)-n),o=Math.max(0,Math.abs(t.z-e.z)-s);return $n(r*r+o*o)}pick(t,e,n){let s=this.P[t.o].tm,r=null,o=1e9,a=e.r<5;if(this.around(t.x,t.z,n,c=>{if(c.hp<=0||!this.foe(t.o,c.o)||a&&c.k==="ruea"&&e.m!==1)return;let l=this.dist(t,c);if(l>n||e.mn&&l<e.mn||l>e.si&&!this.seen(s,c.x,c.z))return;let h=l-(e.vs[bt[c.k].c]||1)*4-(c.k==="mo"?3:0);h<o&&(o=h,r=c)}),!r)for(let c of this.B){if(c.hp<=0||!this.foe(t.o,c.o))continue;let l=this.dist(t,c);if(l>n||e.mn&&l<e.mn)continue;let h=l+(c.k==="pom"?-8:0);h<o&&(o=h,r=c)}return r}hurt(t,e,n,s){if(t.hp<=0)return;let r=s.vs[t.bld?"B":bt[t.k].c]||1,o=e*r;t.bld&&!this.done(t)&&(o*=1.3),t.bld&&this.t>12e3&&(o*=Math.min(4,1+(this.t-12e3)/4e3)),t.hp-=o,t.bld?(this.t-t.hit>100&&this.ev.push({e:"atk",o:t.o,x:t.x,z:t.z}),t.hit=this.t):(t.ls=this.t,!t.tg&&!t.or&&n&&bt[t.k].d&&this.foe(t.o,n.o)&&(t.tg=n.id)),t.hp<=0&&n&&this.P[n.o].kil++}fire(t,e,n){if(this.ev.push({e:"sh",a:t.id,k:t.k,x:t.x,z:t.z,gx:e.x,gz:e.z,g:e.id}),!n.ar&&!t.bld){n.spl?this.splash(e.x,e.z,n,t,e):this.hurt(e,n.d,t,n);return}let s=this.dist(t,e),r=n.ar==="arw"?34:42;this.S.push({t:this.t+Math.max(1,Math.round(s/r*10)),x:e.x,z:e.z,g:e.id,o:t.o,by:t.id,k:t.k,b:t.bld?1:0})}splash(t,e,n,s,r){r&&this.hurt(r,n.d,s,n);let o=n.spl;this.around(t,e,o+3,a=>{if(a===r||a.hp<=0||!this.foe(s.o,a.o))return;let c=a.x-t,l=a.z-e;c*c+l*l<(o+bt[a.k].rad)*(o+bt[a.k].rad)&&this.hurt(a,n.d*.5,s,n)})}step(t){if(this.ev=[],t)for(let o of t)this.cmd(o.o,o.c);if(this.over){this.t++;return}let e=++this.t;if(!this.o.noSea){let o=this.o.sea||Jh;this.st++,this.sea===0&&this.st===o[0][1]-300&&this.ev.push({e:"say",m:"\u0E19\u0E49\u0E33\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E01\u0E33\u0E25\u0E31\u0E07\u0E21\u0E32 \u0E2D\u0E35\u0E01 30 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E19\u0E49\u0E33\u0E08\u0E30\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07"}),this.sea===2&&this.st===o[2][1]-200&&this.ev.push({e:"say",m:"\u0E19\u0E49\u0E33\u0E01\u0E33\u0E25\u0E31\u0E07\u0E08\u0E30\u0E25\u0E14 \u0E1E\u0E32\u0E40\u0E23\u0E37\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33"});let a=this.wl;if(this.sea===1&&(this.wl=Math.min(Ls,Math.floor(this.st/o[1][1]*(Ls+1)))),this.sea===3&&(this.wl=Math.max(0,Ls-Math.floor(this.st/o[3][1]*(Ls+1)))),this.st>=o[this.sea][1]&&(this.st=0,this.sea=(this.sea+1)%4,this.sea===2&&(this.wl=Ls),this.sea===0&&(this.wl=0),this.ev.push({e:"sea",s:o[this.sea][0]})),this.wl!==a){this.reblock();for(let c of this.U){let l=bt[c.k].m;if(!this.pass[l][Ne(c.x,c.z)]){let h=this.near(l,Ne(c.x,c.z));h>=0&&(c.x=Ti(h),c.z=Ai(h))}if(l===2&&this.pass[2][Ne(c.x,c.z)]>1){let h=this.near(2,Ne(c.x,c.z),40);h>=0&&(c.or="mv",c.tx=c.gx=Ti(h),c.tz=c.gz=Ai(h),c.tg=0)}}}}if(e%10===0){for(let o of this.P)if(!o.out){let[a,c]=this.inc(o.i);o.r=Math.min(3e3,o.r+a/60),o.w=Math.min(3e3,o.w+c/60)}}for(let o of this.P)o.up&&--o.up===0&&(o.lv++,this.ev.push({e:"lv",o:o.i,l:o.lv}));this.grid();for(let o of this.B){let a=kt[o.k];if(o.pg<a.t){o.pg++,o.hp=Math.min(a.hp,o.hp+a.hp*.9/a.t),o.pg>=a.t&&this.ev.push({e:"bok",id:o.id,o:o.o,k:o.k});continue}if(o.fx&&(o.fx--,o.hp=Math.min(a.hp,o.hp+a.hp*.003)),o.q.length&&++o.qt>=bt[o.q[0]].t){let c=o.q.shift();o.qt=0;let l=o.z<0?1:-1,h=this.unit(o.o,c,o.x,o.z+l*(o.h*3/2+1.6));h.ax=h.x,h.az=h.z,this.P[o.o].mk++,o.rx!=null&&this.move([h],o.rx,o.rz,1),this.ev.push({e:"uok",id:h.id,o:o.o,k:c})}if(a.d){if(o.cd>0)o.cd--;else if((e+o.id)%3===0){let c=this.pick(o,{...a,si:a.si},a.r);c&&(o.tg=c.id,o.cd=a.cd,this.fire(o,c,a))}}}this.grid();let n=this.U;for(let o of n)this.think(o,e);if(this.push(),this.S.length){let o=[];for(let a of this.S){if(a.t>e){o.push(a);continue}let c=a.b?kt[a.k]:bt[a.k],l=this.byId.get(a.g),h=this.byId.get(a.by)||{o:a.o,id:0};if(c.spl){this.ev.push({e:"bm",x:a.x,z:a.z,r:c.spl});let u=null;if(l&&l.hp>0){let d=l.x-a.x,f=l.z-a.z;(l.bld||d*d+f*f<16)&&(u=l)}this.splash(a.x,a.z,c,h,u)}else l&&l.hp>0&&this.hurt(l,c.d,h,c)}this.S=o}let s=0;for(let o of n)o.hp<=0&&(s=1,this.byId.delete(o.id),this.P[o.o].ret++,this.ev.push({e:"ret",id:o.id,o:o.o,k:o.k,x:o.x,z:o.z}));s&&(this.U=n.filter(o=>o.hp>0)),s=0;let r=[];for(let o of this.B)o.hp<=0&&(s=1,this.byId.delete(o.id),this.ev.push({e:"bko",id:o.id,o:o.o,k:o.k,x:o.x,z:o.z}),o.k==="hq"&&r.push(o.o));if(s){this.B=this.B.filter(o=>o.hp>0),this.reblock();for(let o of r)!this.cnt(o,"hq")&&!this.o.keepHq&&this.lose(o)}e%5===0&&(this.points(),this.vis());for(let o of this.P)o.ai>=0&&!o.out&&!o.nat&&(e+o.i*7)%Qi[o.ai].ev===0&&this.brain(o);this.o.tick&&this.o.tick(this)}think(t,e){let n=bt[t.k];if(t.cd>0&&t.cd--,t.at>0&&t.at--,t.mv=0,t.k==="mo"){let r=null,o=0;if(((e+t.id)%5===0||t.tg)&&(this.around(t.x,t.z,14,a=>{if(this.foe(t.o,a.o)||a===t||a.k==="ruea"||a.hp<=0)return;let c=1-a.hp/bt[a.k].hp,l=a.x-t.x,h=a.z-t.z;c>o&&l*l+h*h<196&&(o=c,r=a)}),t.tg=r?r.id:0,r&&t.or!=="mv")){if(this.dist(t,r)<n.r){if(t.at=6,e%5===0&&(r.hp=Math.min(bt[r.k].hp,r.hp+bt[r.k].hp*.022+3),this.ev.push({e:"hl",id:r.id})),this.face(t,r.x-t.x,r.z-t.z),!t.or)return}else if(!t.or){this.go(t,n,r.x,r.z);return}}}let s=t.tg?this.byId.get(t.tg):null;if(s&&(s.hp<=0||t.k==="mo"||!this.foe(t.o,s.o))&&(s=null),!s&&t.tg&&t.k!=="mo"&&(t.tg=0,t.or==="at"&&(t.or="",t.ax=t.x,t.az=t.z)),t.or!=="mv"&&n.d&&(e+t.id)%4===0&&(!s||t.or!=="at"&&(s.bld||this.dist(t,s)>n.r+2))){let r=this.pick(t,n,Math.max(n.r+2,t.hold?n.r:n.si*.72));r&&(!s||r!==s)&&(t.tg=r.id,s=r)}if(s&&t.or!=="mv"){let r=this.dist(t,s),o=n.m===0&&this.pass[0][Ne(t.x,t.z)]>1;if(r<=n.r&&!(n.mn&&r<n.mn)){this.face(t,s.x-t.x,s.z-t.z),t.cd<=0&&(t.cd=o?Math.round(n.cd*1.6):n.cd,t.at=Math.min(8,n.cd),this.fire(t,s,n));return}if(t.hold){t.tg=0;return}let a=t.x-t.ax,c=t.z-t.az;if(!t.or&&a*a+c*c>900){t.tg=0,t.or="mv",t.tx=t.gx=t.ax,t.tz=t.gz=t.az;return}if(t.or!=="at"&&r>n.si*1.3)t.tg=0;else{if(n.mn&&r<n.mn){this.go(t,n,t.x*2-s.x,t.z*2-s.z);return}!this.go(t,n,s.x,s.z,s)&&t.or!=="at"&&(t.tg=0);return}}if(t.or==="am"||t.or==="mv"){let r=t.tx-t.x,o=t.tz-t.z;if(r*r+o*o<(t.stk>12?30:.8)||t.stk>45){t.or="",t.ax=t.x,t.az=t.z,t.stk=0;return}this.go(t,n,t.tx,t.tz)||(t.or="",t.ax=t.x,t.az=t.z)}}face(t,e,n){let s=$n(e*e+n*n);s>.001&&(t.hx=e/s,t.hz=n/s)}go(t,e,n,s,r){let o=e.m,a=this.pass[o],c=Ne(t.x,t.z),l=n-t.x,h=s-t.z,u=$n(l*l+h*h);if(u<.05)return!0;if(!(u<26&&this.clear(o,t.x,t.z,n,s))){let T=Ne(r||u<20?n:t.gx,r||u<20?s:t.gz);if((!a[T]||o===2&&a[T]>1)&&(T=this.near(o,T,r?14:30),T<0))return!1;let M=this.field(o,T),v=c,E=M[v];if(E===255){let N=this.near(o,c,8);if(N<0||M[N]===255)return!1;l=Ti(N)-t.x,h=Ai(N)-t.z}else{for(let N=0;N<3&&E<8;N++){let L=v+Kh[E]+jh[E]*128;if(N&&!this.clear(o,t.x,t.z,Ti(L),Ai(L)))break;v=L,E=M[v]}if(v===c){if(r)return!0;l=n-t.x,h=s-t.z}else l=Ti(v)-t.x,h=Ai(v)-t.z}u=$n(l*l+h*h)||1}let d=a[c]||1,f=e.sp*(o===0?d>1?.38:this.M.road[Math.floor(c/128)*this.M.V+c%128]>.5?1.15:1:o===1?d>1?.8:1:d>1?.3:1)*hn,p=Math.min(f,u),x=t.x,g=t.z;l/=u,h/=u;let m=o===2||e.c==="e"?.18:.45,b=t.hx+(l-t.hx)*m,y=t.hz+(h-t.hz)*m;l*t.hx+h*t.hz<-.9&&(b+=h*.3,y-=l*.3),this.face(t,b,y);let _=o===2?t.hx*(.35+.65*Math.max(0,l*t.hx+h*t.hz)):l,I=o===2?t.hz*(.35+.65*Math.max(0,l*t.hx+h*t.hz)):h;this.slide(t,o,_*p,I*p);let C=t.x-x,P=t.z-g;return t.mv=1,C*C+P*P<f*f*.08?t.stk++:t.stk>0&&t.stk--,!0}slide(t,e,n,s){let r=this.pass[e];r[Ne(t.x+n,t.z+s)]?(t.x+=n,t.z+=s):r[Ne(t.x+n,t.z)]?t.x+=n:r[Ne(t.x,t.z+s)]&&(t.z+=s)}push(){for(let t of this.U){let e=bt[t.k],n=0,s=0;if(this.around(t.x,t.z,e.rad+2.6,r=>{if(r===t||r.hp<=0)return;let o=bt[r.k];if(e.m===2!=(o.m===2))return;let a=t.x-r.x,c=t.z-r.z,l=e.rad+o.rad,h=a*a+c*c;if(h>=l*l)return;h=$n(h),h<.01&&(a=t.id>r.id?.1:-.1,c=.05,h=.11);let u=(l-h)*(o.rad/(e.rad+o.rad))*(t.mv||!r.mv?1:.35);n+=a/h*u,s+=c/h*u}),n||s){let r=$n(n*n+s*s),o=Math.min(.42,r*.45)/r;this.slide(t,e.m,n*o,s*o)}}}points(){for(let t of this.pts){let e={};this.around(t.x,t.z,9,s=>{let r=s.x-t.x,o=s.z-t.z;if(s.hp>0&&r*r+o*o<81&&bt[s.k].c!=="b"){let a=this.P[s.o].tm;(e[a]=e[a]||{f:0,o:s.o,n:0}).n++,"isah".includes(bt[s.k].c)&&!e[a].f&&(e[a].f=1,e[a].o=s.o)}});let n=Object.keys(e);if(n.length===1&&e[n[0]].f){let s=e[n[0]].o;if(t.o>=0&&!this.foe(t.o,s)){t.pg=Math.min(100,t.pg+8),t.by=t.o;continue}t.by!==s&&t.by>=0&&t.pg>0&&(t.by<0||this.foe(t.by,s))?(t.pg-=12,t.pg<=0&&(t.pg=0,t.o>=0&&this.ev.push({e:"lost",o:t.o,p:t.i}),t.o=-1,t.by=s)):(t.by=s,t.pg+=10,t.pg>=100&&(t.pg=100,t.o!==s&&(t.o=s,this.ev.push({e:"cap",o:s,p:t.i}))))}else!n.length&&t.o<0&&t.pg>0?t.pg=Math.max(0,t.pg-4):!n.length&&t.o>=0&&t.pg<100&&(t.pg=Math.min(100,t.pg+4))}}brain(t){let e=t.i,n=Qi[t.ai],s=t.A,r=this.B.find(T=>T.o===e&&T.k==="hq");if(!r)return;let o=this.U.filter(T=>T.o===e),a=this.B.filter(T=>T.o===e),c=T=>a.filter(M=>M.k===T).length,l=T=>a.some(M=>M.k===T&&this.done(M)),h=a.some(T=>!this.done(T)),u=this.pop(e),d=this.cap(e),f=this.t/600,p=[["fuek",1],["yung",1],["pom",t.ai?1:0],["yung",2],["fuek",t.ai?2:1],["yung",3],["pha",t.lv>1?1:0],["pom",t.ai+1],["yung",4],["uthu",t.lv>1&&t.ai&&!s.nw?1:0],["lo",t.lv>2?1:0],["yung",5+t.ai],["pha",t.ai>1&&t.lv>2?2:1],["pom",2+t.ai*2]];if((!h||t.ai>1&&t.w>400)&&!s.su)for(let[T,M]of p){if(c(T)>=M)continue;let v=kt[T];if((v.lv||1)>t.lv)continue;if(t.r<v.cost[0]||t.w<v.cost[1]){T!=="pom"&&(s.sv=v.cost);break}s.sv=0;let E=0;for(let N=0;N<26&&!E;N++){let L=6+N*.55,D=Math.round((this.rnd()*2-1)*L),G=Math.round((this.rnd()*2-1)*L),B=r.cx+D,j=r.cz+G;this.can(e,T,B,j)||(this.cmd(e,{t:"bd",k:T,x:B,z:j}),E=1)}!E&&T==="uthu"&&(s.nw=(s.nt=(s.nt||0)+1)>8?1:0);break}if(s.su=0,!t.up&&t.lv<3&&f>(t.lv===1?[4.5,2.6,1.8][t.ai]:[11,6.5,4.6][t.ai])&&l("fuek")&&c("yung")>1&&!(this.t-(s.df||-999)<200)){let T=Mo[t.lv+1];t.r>=T[0]&&t.w>=T[1]?this.cmd(e,{t:"up"}):s.su=1}if(t.r>t.w+260?this.cmd(e,{t:"ex",k:"r"}):t.w>t.r+260&&this.cmd(e,{t:"ex",k:"w"}),u<Math.min(d,n.mx)&&!(s.su&&u>9&&t.r<900)){let T={};for(let N of this.U)if(this.foe(e,N.o)&&this.seen(t.tm,N.x,N.z)){let L=bt[N.k].c;T[L]=(T[L]||0)+bt[N.k].pop}let M={dab:3+(T.s||0),hok:2+(T.e||0)*1.4+(T.h||0),tha:3+(T.i||0)*.5,mo:o.filter(N=>N.k==="mo").length<o.length/9?2:0,ma:1.5+(T.a||0)*.6,chang:3,puen:o.filter(N=>N.k==="puen").length<3?3:0,ruea:o.filter(N=>N.k==="ruea").length<(this.sea===2?4:2)?2:0},v=s.sv&&o.length>5?s.sv.slice():[0,0],E=this.t-(s.df||-999)<80;for(let N of a.slice().reverse()){if(!kt[N.k].tr||!this.done(N)||N.q.length>1)continue;let L=kt[N.k].tr.filter(B=>(bt[B].lv||1)<=t.lv),D=N.nx;if(!D||E){let B=0;for(let H of L)B+=M[H];let j=this.rnd()*B;for(let H of L)if(j-=M[H],j<=0){D=H;break}}if(!D)continue;let G=bt[D].cost;t.r-v[0]>=G[0]&&t.w-v[1]>=G[1]?(N.nx=null,this.cmd(e,{t:"tr",b:N.id,k:D,n:1})):(N.nx=D,G[0]+G[1]>200&&o.length>7&&!E&&(v[0]+=G[0],v[1]+=G[1]))}}let x=[];for(let T of this.U)this.foe(e,T.o)&&a.some(M=>{let v=M.x-T.x,E=M.z-T.z;return v*v+E*E<1500})&&x.push(T);let g=o.filter(T=>T.k!=="ruea"),m=g.filter(T=>!T.or&&!T.tg);if(x.length){let T=x[0],M=g.filter(v=>v.or!=="at"&&(v.x-r.x)*(v.x-r.x)+(v.z-r.z)*(v.z-r.z)<8100);M.length&&this.cmd(e,{t:"mv",u:M.map(v=>v.id),x:T.x,z:T.z,a:1}),s.df=this.t}let b=this.pts.filter(T=>T.o===e).length,y=this.pts.filter(T=>T.o<0||this.foe(e,T.o)&&(b<3||o.length>8)).sort((T,M)=>(T.x-r.x)*(T.x-r.x)+(T.z-r.z)*(T.z-r.z)-((M.x-r.x)*(M.x-r.x)+(M.z-r.z)*(M.z-r.z))||T.i-M.i),_=b;if(y.length&&_<[2,4,6][t.ai]&&!x.length){let T=y[0],M=m.filter(E=>"isah".includes(bt[E.k].c)&&E.k!=="mo").sort((E,N)=>(E.x-T.x)*(E.x-T.x)+(E.z-T.z)*(E.z-T.z)-((N.x-T.x)*(N.x-T.x)+(N.z-T.z)*(N.z-T.z))||E.id-N.id).slice(0,T.o<0?4:7),v=0;for(let E of this.U)this.foe(e,E.o)&&this.seen(t.tm,E.x,E.z)&&(E.x-T.x)*(E.x-T.x)+(E.z-T.z)*(E.z-T.z)<900&&(v+=bt[E.k].pop);M.length>(T.o<0?1:3)&&M.length>v&&!o.some(E=>E.or==="am"&&(E.gx-T.x)*(E.gx-T.x)+(E.gz-T.z)*(E.gz-T.z)<40)&&this.cmd(e,{t:"mv",u:M.map(E=>E.id),x:T.x,z:T.z,a:1})}let I=this.B.filter(T=>this.foe(e,T.o)),C=Math.min(n.w[1],n.w[0]+(s.wv||0)*4);if(!I.length)return;if(s.atk){let T=g.filter(M=>s.g&&s.g.includes(M.id));if(T.length<Math.max(2,s.n*.28))s.atk=0,s.g=null,t.ai&&T.length&&this.cmd(e,{t:"mv",u:T.map(M=>M.id),x:r.x,z:r.z+(r.z<0?14:-14),a:0});else{let M=I.find(E=>E.id===s.tb)||this.tgtB(e,r,I);s.tb=M.id;let v=T.filter(E=>!E.or&&!E.tg);v.length&&this.cmd(e,{t:"mv",u:v.map(E=>E.id),x:M.x,z:M.z,a:1})}}else if(!x.length&&f>[5,2.4,1.2][t.ai]&&this.sea!==1&&!(this.sea===0&&this.st>(this.o.sea||Jh)[0][1]-450)){let T=g.filter(v=>v.or!=="at"&&v.k!=="mo"||v.k==="mo"),M=0;for(let v of T)M+=bt[v.k].pop;if(M>=C&&(this.sea!==2||T.some(v=>v.k==="chang")||t.ai<1)){let v=this.tgtB(e,r,I);s.atk=1,s.tb=v.id,s.g=T.map(E=>E.id),s.n=T.length,s.wv=(s.wv||0)+1,this.cmd(e,{t:"mv",u:s.g,x:v.x,z:v.z,a:1}),this.ev.push({e:"wave",o:e,x:v.x,z:v.z})}}let P=o.filter(T=>T.k==="ruea"&&!T.or&&!T.tg);if(P.length>1){let T=this.tgtB(e,r,I);this.cmd(e,{t:"mv",u:P.map(M=>M.id),x:T.x+(this.rnd()-.5)*30,z:T.z+(this.rnd()-.5)*30,a:1})}}tgtB(t,e,n){let s=n[0],r=1e18;for(let o of n){let a=o.x-e.x,c=o.z-e.z,l=a*a+c*c+(o.k==="hq"?0:900)+(o.k==="pom"?3e3:0);l<r&&(r=l,s=o)}return s}save(){let{t,rs:e,id:n,U:s,B:r,S:o,P:a,pts:c,sea:l,st:h,wl:u,over:d}=this,f={};for(let p of this.teams){let x="";for(let g of this.V[p])x+=g;f[p]=x}return JSON.parse(JSON.stringify({t,rs:e,id:n,U:s,B:r,S:o,P:a,pts:c,sea:l,st:h,wl:u,over:d,V:f,X:this.X||null}))}load(t){let{V:e,...n}=JSON.parse(JSON.stringify(t));Object.assign(this,n),this.init();for(let s of this.teams)if(e[s])for(let r=0;r<re*re;r++)this.V[s][r]=+e[s][r];return this.ev=[],this}hash(){let t=this.t|0,e=n=>{t=Math.imul(t^(n*1024|0),16777619)};for(let n of this.U)e(n.id),e(n.x),e(n.z),e(n.hp);for(let n of this.B)e(n.id),e(n.hp);for(let n of this.P)e(n.r),e(n.w);return e(this.rs/4096),t>>>0}};var Rd={n:[-26,-172],e:[172,40],w:[-172,16],s:[-42,172],ne:[150,-96]},So=i=>i.B.filter(t=>t.k==="hq"&&i.P[t.o].tm===0),Ds=(i,t,e,n)=>{let[s,r]=Rd[n],o=[],a=0;for(let l in e)for(let h=0;h<Math.round(e[l]);h++){let u=i.unit(t,l,s+(a%6-2.5)*3,r+Math.floor(a/6)*3*(r<0?-1:1)*.6);o.push(u),a++}let c=So(i);if(c.length&&o.length){let l=c[0],h=1e18;for(let u of c){let d=(u.x-s)*(u.x-s)+(u.z-r)*(u.z-r);d<h&&(h=d,l=u)}i.move(o,l.x,l.z,1)}return o},tu=(i,t)=>{if(i.t%50)return;let e=i.U.filter(s=>s.o===t&&!s.or&&!s.tg&&!s.gd),n=So(i);if(e.length&&n.length){let s=n[Math.floor(i.rnd()*n.length)];i.move(e,s.x,s.z,1)}},eu=i=>{!i.over&&i.P.every(t=>t.tm!==0||t.out)&&(i.over={tm:1,t:i.t})},nu=i=>{i.over||(i.over={tm:0,t:i.t})},Rr=(i,t,e)=>[Math.min(e,i.B.filter(n=>n.o===0&&n.k===t&&i.done(n)).length),e],Ir=(i,t,e)=>[Math.min(e,i.U.filter(n=>n.o===0&&(!t||n.k===t)).length),e],Id=(i,t)=>[Math.min(t,i.pts.filter(e=>e.o===0).length),t],Qh=(i,t,e,n)=>{let s=i.M.bases[e];i.camp(t,s.x,s.z);for(let[r,o,a]of n)i.build(t,r,Math.floor((s.x+o+192)/3),Math.floor((s.z+a+192)/3),1);for(let r of i.U)r.o===t&&(r.gd=1,r.ax=r.x,r.az=r.z)},Ke=(i,t)=>({t:i,f:t}),Yn=[{n:"\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32\u0E02\u0E2D\u0E07\u0E01\u0E23\u0E38\u0E07",hint:["\u0E41\u0E15\u0E30\u0E1B\u0E38\u0E48\u0E21 \u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E14\u0E49\u0E32\u0E19\u0E25\u0E48\u0E32\u0E07 \u0E40\u0E25\u0E37\u0E2D\u0E01\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E25\u0E32\u0E01\u0E44\u0E1B\u0E27\u0E32\u0E07\u0E43\u0E01\u0E25\u0E49\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32","\u0E41\u0E15\u0E30 \u0E2A\u0E23\u0E49\u0E32\u0E07 \u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07 \u0E41\u0E25\u0E49\u0E27\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27 \u0E08\u0E30\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E17\u0E2B\u0E32\u0E23\u0E44\u0E14\u0E49\u0E21\u0E32\u0E01\u0E02\u0E36\u0E49\u0E19","\u0E41\u0E15\u0E30\u0E01\u0E25\u0E38\u0E48\u0E21\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E43\u0E01\u0E25\u0E49\u0E40\u0E2A\u0E32\u0E18\u0E07\u0E2A\u0E35\u0E02\u0E32\u0E27 \u0E22\u0E37\u0E19\u0E23\u0E2D\u0E08\u0E19\u0E18\u0E07\u0E02\u0E36\u0E49\u0E19","\u0E41\u0E15\u0E30\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E01\u0E14\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E14\u0E32\u0E1A\u0E2B\u0E23\u0E37\u0E2D\u0E1E\u0E25\u0E18\u0E19\u0E39","\u0E41\u0E15\u0E30\u0E1B\u0E38\u0E48\u0E21 \u0E17\u0E31\u0E49\u0E07\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E44\u0E1B\u0E17\u0E32\u0E07\u0E17\u0E35\u0E48\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E21\u0E32"],b:"\u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07\u0E04\u0E37\u0E2D\u0E2B\u0E31\u0E27\u0E43\u0E08\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E22\u0E36\u0E14\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32 \u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E49\u0E27\u0E44\u0E25\u0E48\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E17\u0E35\u0E48\u0E21\u0E32\u0E41\u0E22\u0E48\u0E07\u0E02\u0E49\u0E32\u0E27",know:"\u0E17\u0E35\u0E48\u0E25\u0E38\u0E48\u0E21\u0E2A\u0E2D\u0E07\u0E1D\u0E31\u0E48\u0E07\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E40\u0E08\u0E49\u0E32\u0E1E\u0E23\u0E30\u0E22\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E41\u0E2B\u0E25\u0E48\u0E07\u0E1B\u0E25\u0E39\u0E01\u0E02\u0E49\u0E32\u0E27\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E02\u0E2D\u0E07\u0E01\u0E23\u0E38\u0E07\u0E28\u0E23\u0E35\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32 \u0E02\u0E49\u0E32\u0E27\u0E08\u0E36\u0E07\u0E40\u0E25\u0E35\u0E49\u0E22\u0E07\u0E17\u0E31\u0E49\u0E07\u0E0A\u0E32\u0E27\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E25\u0E30\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E",src:"\u0E28\u0E34\u0E25\u0E1B\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21",url:"https://www.silpa-mag.com/?p=27300",sea:0,set(i){let t=i.M.bases[0];i.camp(0,t.x,t.z),i.X={w:0}},goals:[Ke("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23",i=>Rr(i,"fuek",1)),Ke("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27",i=>Rr(i,"yung",1)),Ke("\u0E22\u0E36\u0E14\u0E18\u0E07 2 \u0E41\u0E2B\u0E48\u0E07\u0E43\u0E19\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07",i=>Id(i,2)),Ke("\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A 12 \u0E04\u0E19",i=>[Math.max(i.X.g3|0,Ir(i,null,12)[0]),12]),Ke("\u0E44\u0E25\u0E48\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E17\u0E35\u0E48\u0E1A\u0E38\u0E01\u0E21\u0E32",i=>[i.X.w===2&&!i.U.some(t=>t.o===1)?1:0,1])],tick(i){i.U.filter(t=>t.o===0).length>=12&&(i.X.g3=12),i.X.w===0&&(Yn[0].goals.slice(0,4).every(t=>{let[e,n]=t.f(i);return e>=n})||i.t>4800)&&(i.X.w=2,Ds(i,1,{dab:4,hok:2},"n"),i.ev.push({e:"say",m:"\u0E01\u0E2D\u0E07\u0E42\u0E08\u0E23\u0E21\u0E32\u0E17\u0E32\u0E07\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E40\u0E2B\u0E19\u0E37\u0E2D"}))}},{n:"\u0E1B\u0E49\u0E2D\u0E21\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33",b:"\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E08\u0E30\u0E21\u0E32 5 \u0E23\u0E30\u0E25\u0E2D\u0E01 \u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1B\u0E49\u0E2D\u0E21\u0E1B\u0E37\u0E19\u0E04\u0E38\u0E21\u0E2A\u0E30\u0E1E\u0E32\u0E19 \u0E41\u0E25\u0E30\u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E44\u0E27\u0E49",know:"\u0E1B\u0E49\u0E2D\u0E21\u0E40\u0E1E\u0E0A\u0E23\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E23\u0E07\u0E17\u0E35\u0E48\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E21\u0E32\u0E1A\u0E23\u0E23\u0E08\u0E1A\u0E01\u0E31\u0E19\u0E17\u0E32\u0E07\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01\u0E40\u0E09\u0E35\u0E22\u0E07\u0E43\u0E15\u0E49\u0E02\u0E2D\u0E07\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E04\u0E2D\u0E22\u0E04\u0E38\u0E21\u0E17\u0E48\u0E32\u0E17\u0E35\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E15\u0E48\u0E32\u0E07\u0E0A\u0E32\u0E15\u0E34\u0E15\u0E49\u0E2D\u0E07\u0E17\u0E2D\u0E14\u0E2A\u0E21\u0E2D\u0E23\u0E2D\u0E15\u0E23\u0E27\u0E08",src:"ayutthaya-history.com",url:"https://ayutthaya-history.com/pom-phet.html",sea:0,r:360,set(i){let t=i.M.bases[0];i.camp(0,t.x,t.z),i.build(0,"fuek",69,66,1),i.X={w:0,nx:900}},goals:[Ke("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E1B\u0E49\u0E2D\u0E21\u0E1B\u0E37\u0E19 3 \u0E2B\u0E25\u0E31\u0E07",i=>Rr(i,"pom",3)),Ke("\u0E15\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01 5 \u0E23\u0E30\u0E25\u0E2D\u0E01",i=>[i.X.w-(i.X.w&&i.U.some(t=>t.o===1)?1:0),5])],tick(i){if(i.t>=i.X.nx&&i.X.w<5){let t=++i.X.w;i.X.nx=i.t+750;let e=["n","e","s","w","n"][t-1];Ds(i,1,{dab:2+t*1.4,hok:1+t,tha:t*1.2,ma:t>2?t-1:0},e),i.ev.push({e:"say",m:`\u0E23\u0E30\u0E25\u0E2D\u0E01\u0E17\u0E35\u0E48 ${t} \u0E21\u0E32\u0E17\u0E32\u0E07${{n:"\u0E40\u0E2B\u0E19\u0E37\u0E2D",e:"\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01",s:"\u0E43\u0E15\u0E49",w:"\u0E15\u0E30\u0E27\u0E31\u0E19\u0E15\u0E01"}[e]}`})}}},{n:"\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E0A\u0E49\u0E32\u0E07",b:"\u0E22\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32 \u0E2A\u0E23\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14 \u0E1D\u0E36\u0E01\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01 \u0E41\u0E25\u0E49\u0E27\u0E44\u0E1B\u0E23\u0E37\u0E49\u0E2D\u0E04\u0E48\u0E32\u0E22\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E17\u0E32\u0E07\u0E40\u0E2B\u0E19\u0E37\u0E2D",know:"\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E04\u0E25\u0E49\u0E2D\u0E07\u0E0A\u0E49\u0E32\u0E07\u0E17\u0E33\u0E08\u0E32\u0E01\u0E0B\u0E38\u0E07\u0E15\u0E49\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E17\u0E35\u0E48\u0E40\u0E23\u0E35\u0E22\u0E01\u0E27\u0E48\u0E32\u0E40\u0E2A\u0E32\u0E15\u0E30\u0E25\u0E38\u0E07 \u0E1B\u0E31\u0E01\u0E40\u0E23\u0E35\u0E22\u0E07\u0E2B\u0E48\u0E32\u0E07\u0E01\u0E31\u0E19\u0E23\u0E32\u0E27\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E04\u0E37\u0E1A\u0E25\u0E49\u0E2D\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E04\u0E2D\u0E01",src:"Thai PBS",url:"https://www.thaipbs.or.th/news/content/280452",sea:0,r:420,w:420,set(i){let t=i.M.bases[0];i.camp(0,t.x,t.z),i.build(0,"fuek",69,66,1),Qh(i,1,3,[["pom",-20,18],["pom",16,20],["fuek",18,-8]]);for(let e=0;e<5;e++)i.unit(1,e%2?"tha":"dab",-22+e*3,-132).gd=1;i.X={nx:2400}},goals:[Ke("\u0E22\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19 2",i=>[Math.min(2,i.P[0].lv),2]),Ke("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E19\u0E35\u0E22\u0E14\u0E0A\u0E49\u0E32\u0E07",i=>Rr(i,"pha",1)),Ke("\u0E1D\u0E36\u0E01\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01 2 \u0E40\u0E0A\u0E37\u0E2D\u0E01",i=>[Math.max(i.X.g|0,Ir(i,"chang",2)[0]),2]),Ke("\u0E23\u0E37\u0E49\u0E2D\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01",i=>[i.P[1].out?1:0,1])],tick(i){Ir(i,"chang",2)[0]===2&&(i.X.g=2),i.t>=i.X.nx&&!i.P[1].out&&(i.X.nx=i.t+1300,Ds(i,1,{dab:3,tha:2,hok:1},"n"))}},{n:"\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01",b:"\u0E19\u0E49\u0E33\u0E01\u0E33\u0E25\u0E31\u0E07\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07 \u0E17\u0E2B\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E25\u0E33\u0E1A\u0E32\u0E01\u0E41\u0E15\u0E48\u0E40\u0E23\u0E37\u0E2D\u0E41\u0E25\u0E48\u0E19\u0E16\u0E36\u0E07\u0E17\u0E38\u0E01\u0E17\u0E35\u0E48 \u0E43\u0E0A\u0E49\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A\u0E44\u0E1B\u0E23\u0E37\u0E49\u0E2D\u0E04\u0E48\u0E32\u0E22\u0E1D\u0E31\u0E48\u0E07\u0E15\u0E30\u0E27\u0E31\u0E19\u0E2D\u0E2D\u0E01",know:"\u0E40\u0E01\u0E32\u0E30\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32\u0E21\u0E35\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E25\u0E49\u0E2D\u0E21\u0E17\u0E38\u0E01\u0E14\u0E49\u0E32\u0E19\u0E41\u0E25\u0E30\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E35\u0E48\u0E25\u0E38\u0E48\u0E21 \u0E1E\u0E2D\u0E16\u0E36\u0E07\u0E24\u0E14\u0E39\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01\u0E19\u0E49\u0E33\u0E08\u0E30\u0E17\u0E48\u0E27\u0E21 \u0E04\u0E19\u0E08\u0E36\u0E07\u0E43\u0E0A\u0E49\u0E40\u0E23\u0E37\u0E2D\u0E41\u0E25\u0E30\u0E04\u0E39\u0E04\u0E25\u0E2D\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E32\u0E07\u0E2A\u0E31\u0E0D\u0E08\u0E23",src:"\u0E21\u0E15\u0E34\u0E0A\u0E19",url:"https://www.matichon.co.th/prachachuen/news_1161902",sea:[["dry",300],["rise",300],["flood",9e8],["fall",300]],lv:2,r:480,w:520,set(i){let t=i.M.bases[0];i.camp(0,t.x,t.z),i.build(0,"fuek",69,66,1);let e=i.near(2,11068,40);i.unit(0,"ruea",-14,78),i.unit(0,"ruea",-4,76),Qh(i,1,4,[["pom",-20,-14],["pom",-22,12],["pom",4,-24]]),i.X={nx:1800}},goals:[Ke("\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2D\u0E39\u0E48\u0E40\u0E23\u0E37\u0E2D",i=>Rr(i,"uthu",1)),Ke("\u0E21\u0E35\u0E40\u0E23\u0E37\u0E2D\u0E23\u0E1A 5 \u0E25\u0E33",i=>[Math.max(i.X.g|0,Ir(i,"ruea",5)[0]),5]),Ke("\u0E23\u0E37\u0E49\u0E2D\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01",i=>[i.P[1].out?1:0,1])],tick(i){if(i.X.g=Math.max(i.X.g|0,Ir(i,"ruea",5)[0]),i.t>=i.X.nx&&!i.P[1].out){i.X.nx=i.t+1200;let t=i.near(2,3940,40),e=[];for(let n=0;n<2;n++)e.push(i.unit(1,"ruea",160+n*6,-34));i.move(e,20,70,1),i.ev.push({e:"say",m:"\u0E40\u0E23\u0E37\u0E2D\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E21\u0E32\u0E17\u0E32\u0E07\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E1B\u0E48\u0E32\u0E2A\u0E31\u0E01"})}}},{n:"\u0E02\u0E1A\u0E27\u0E19\u0E02\u0E49\u0E32\u0E27\u0E40\u0E02\u0E49\u0E32\u0E01\u0E23\u0E38\u0E07",b:"\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E02\u0E49\u0E32\u0E27 6 \u0E40\u0E25\u0E48\u0E21\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E21\u0E32\u0E08\u0E32\u0E01\u0E17\u0E34\u0E28\u0E43\u0E15\u0E49 \u0E04\u0E38\u0E49\u0E21\u0E01\u0E31\u0E19\u0E43\u0E2B\u0E49\u0E16\u0E36\u0E07\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E19\u0E49\u0E2D\u0E22 4 \u0E40\u0E25\u0E48\u0E21",know:"\u0E02\u0E49\u0E32\u0E27\u0E40\u0E1B\u0E47\u0E19\u0E1E\u0E37\u0E0A\u0E40\u0E28\u0E23\u0E29\u0E10\u0E01\u0E34\u0E08\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E02\u0E2D\u0E07\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32\u0E21\u0E32\u0E15\u0E31\u0E49\u0E07\u0E41\u0E15\u0E48\u0E41\u0E23\u0E01\u0E15\u0E31\u0E49\u0E07\u0E01\u0E23\u0E38\u0E07 \u0E04\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E02\u0E2D\u0E07\u0E1B\u0E48\u0E32\u0E41\u0E25\u0E30\u0E1B\u0E25\u0E32\u0E19\u0E49\u0E33\u0E08\u0E37\u0E14",src:"\u0E28\u0E34\u0E25\u0E1B\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21",url:"https://www.silpa-mag.com/?p=33900",sea:0,r:380,w:300,set(i){let t=i.M.bases[0];i.camp(0,t.x,t.z),i.build(0,"fuek",69,66,1);for(let e=0;e<3;e++)i.unit(0,"ma",-30+e*3,64);i.X={in:0,go:0,n:0,nx:700}},goals:[Ke("\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E16\u0E36\u0E07\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32 4 \u0E40\u0E25\u0E48\u0E21",i=>[Math.min(4,i.X.in),4])],tick(i){let t=i.X,e=So(i)[0];if(e){if(t.n<6&&i.t>=600+t.n*420){t.n++;let n=i.unit(0,"kw",-46,170);n.kw=1,t.n===1&&i.ev.push({e:"say",m:"\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E02\u0E49\u0E32\u0E27\u0E40\u0E25\u0E48\u0E21\u0E41\u0E23\u0E01\u0E2D\u0E2D\u0E01\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E08\u0E32\u0E01\u0E17\u0E34\u0E28\u0E43\u0E15\u0E49\u0E41\u0E25\u0E49\u0E27"})}for(let n of i.U)if(n.kw&&n.hp>0){n.or||i.move([n],e.x,e.z+13,0);let s=n.x-e.x,r=n.z-e.z;s*s+r*r<420&&(t.in++,n.hp=0,n.kw=0,n.in=1,i.P[0].r+=80,i.P[0].ret--,i.ev.push({e:"say",m:`\u0E40\u0E01\u0E27\u0E35\u0E22\u0E19\u0E16\u0E36\u0E07\u0E41\u0E25\u0E49\u0E27 ${t.in} \u0E40\u0E25\u0E48\u0E21`}))}if(i.t>=t.nx&&t.n<=6&&i.t<4200){t.nx=i.t+560,t.k=(t.k|0)+1;let n=[];for(let s=0;s<3+t.k*.6;s++)n.push(i.unit(1,s%3===2?"tha":s%2?"ma":"dab",(t.k%2?-110:70)+s*3,150));i.move(n,-36,122,1)}t.n===6&&t.in<4&&!i.U.some(n=>n.kw)&&i.t>3e3&&(i.P[0].out=1)}}},{n:"\u0E28\u0E36\u0E01\u0E43\u0E2B\u0E0D\u0E48\u0E23\u0E31\u0E01\u0E29\u0E32\u0E01\u0E23\u0E38\u0E07",b:"\u0E17\u0E31\u0E1E\u0E43\u0E2B\u0E0D\u0E48\u0E25\u0E49\u0E2D\u0E21\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E17\u0E31\u0E49\u0E07\u0E2A\u0E35\u0E48\u0E17\u0E34\u0E28 \u0E22\u0E31\u0E19\u0E44\u0E27\u0E49\u0E43\u0E2B\u0E49\u0E44\u0E14\u0E49\u0E08\u0E19\u0E19\u0E49\u0E33\u0E40\u0E2B\u0E19\u0E37\u0E2D\u0E21\u0E32\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07 \u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E08\u0E30\u0E15\u0E49\u0E2D\u0E07\u0E16\u0E2D\u0E22",know:"\u0E1E\u0E07\u0E28\u0E32\u0E27\u0E14\u0E32\u0E23\u0E1E\u0E21\u0E48\u0E32\u0E40\u0E25\u0E48\u0E32\u0E27\u0E48\u0E32\u0E1D\u0E48\u0E32\u0E22\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32\u0E40\u0E04\u0E22\u0E2B\u0E27\u0E31\u0E07\u0E1E\u0E36\u0E48\u0E07\u0E24\u0E14\u0E39\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01 \u0E40\u0E1E\u0E23\u0E32\u0E30\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E19\u0E49\u0E33\u0E21\u0E32\u0E17\u0E31\u0E1E\u0E17\u0E35\u0E48\u0E15\u0E31\u0E49\u0E07\u0E25\u0E49\u0E2D\u0E21\u0E2D\u0E22\u0E39\u0E48\u0E19\u0E2D\u0E01\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E08\u0E30\u0E2D\u0E22\u0E39\u0E48\u0E15\u0E48\u0E2D\u0E44\u0E14\u0E49\u0E22\u0E32\u0E01",src:"KMUTT Library",url:"https://www.lib.kmutt.ac.th/?p=65850",sea:[["dry",6e3],["rise",400],["flood",9e8],["fall",300]],lv:2,r:600,w:600,set(i){let t=i.M.bases[0];i.camp(0,t.x,t.z),i.build(0,"fuek",69,66,1),i.build(0,"pom",86,66,1),i.build(0,"pom",40,66,1),i.build(0,"pom",62,48,1),i.build(0,"yung",52,74,1),i.X={w:0,nx:700}},goals:[Ke("\u0E23\u0E31\u0E01\u0E29\u0E32\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E08\u0E19\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07",i=>[Math.min(600,Math.floor((i.sea>1?6e3:i.t)/10)),600])],tick(i){let t=i.X;if(i.sea>=1&&i.wl>=5&&!t.end){t.end=1,i.ev.push({e:"say",m:"\u0E19\u0E49\u0E33\u0E21\u0E32\u0E41\u0E25\u0E49\u0E27 \u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E16\u0E2D\u0E22\u0E17\u0E31\u0E1E"});for(let e of i.U)e.o===1&&(e.hp=0)}if(i.t>=t.nx&&i.t<5800){let e=++t.w,n="nesw"[e%4];t.nx=i.t+Math.max(420,640-e*22),Ds(i,1,{dab:2+e*.78,hok:1+e*.5,tha:1+e*.6,ma:e>3?e*.35:0,chang:e>5?e*.18:0,puen:e>7?1:0},n),e>5&&Ds(i,1,{dab:e*.6,hok:e*.3},"nesw"[(e+2)%4])}}}],Pd=i=>{let t=i.X,e=i.P.length-1,n=e;if(t.w<12&&i.t>=t.nx){let s=++t.w,r=(.62+n*.38)*[.5,.8,1.15][t.d];t.nx=i.t+620;let o=s<3?["nesw"[s%4]]:s<8?["nesw"[s%4],"nesw"[(s+2)%4]]:["n","e","s","w"];for(let a of o){let c=r/Math.sqrt(o.length);Ds(i,e,{dab:(1.5+s*.9)*c,hok:(1+s*.55)*c,tha:(1+s*.6)*c,ma:s>3?s*.3*c:0,chang:s>5?s*.2*c:0,puen:s>7?s*.1*c:0},a)}i.ev.push({e:"say",m:`\u0E23\u0E30\u0E25\u0E2D\u0E01\u0E17\u0E35\u0E48 ${s} \u0E08\u0E32\u0E01 12`})}tu(i,e),eu(i),t.w>=12&&!i.U.some(s=>s.o===e)&&nu(i)};function Ld(i){if(i.mode==="mis"){let t=Yn[i.mi];return{map:"isle",seed:i.seed,noWin:1,mis:t,players:[{...i.players[0],tm:0,r:t.r||300,w:t.w||300,lv:t.lv||1},{n:"\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01",tm:1,nat:1,col:7,r:0,w:0}],noSea:!t.sea,sea:t.sea||null,setup:t.set,tick(e){if(!e.over){if(t.tick(e),t.sea,i.mi!==4&&i.mi!==2&&i.mi!==3)tu(e,1);else if(e.t%50===0){let n=e.U.filter(r=>r.o===1&&!r.gd&&!r.or&&!r.tg&&r.k!=="ruea"),s=So(e)[0];n.length&&s&&e.move(n,s.x,s.z,1)}eu(e),!e.over&&t.goals.every(n=>{let[s,r]=n.f(e);return s>=r})&&nu(e)}}}}if(i.mode==="def"){let t=i.players.map((e,n)=>({...e,tm:0,ai:null,r:380,w:380}));return{map:"isle",seed:i.seed,noWin:1,players:[...t,{n:"\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01",tm:1,nat:1,col:7,r:0,w:0}],setup(e){t.forEach((n,s)=>{let r=e.M.bases[t.length===1?0:s];e.camp(s,r.x,r.z)}),e.X={w:0,nx:900,d:i.lv||0}},tick:Pd}}return{map:i.map,seed:i.seed,players:i.players}}var wo=i=>new bo(Ld(i));var Ud=0,iu=1,Dd=2;var _f=1,rh=2,li=3,zi=0,tn=1,ze=2,Di=0,Qs=1,su=2,ru=3,ou=4,Nd=5,as=100,zd=101,Fd=102,kd=103,Od=104,Bd=200,Vd=201,Hd=202,Gd=203,zc=204,Fc=205,Wd=206,Xd=207,qd=208,$d=209,Yd=210,Zd=211,Jd=212,Kd=213,jd=214,kc=0,Oc=1,Bc=2,ir=3,Vc=4,Hc=5,Gc=6,Wc=7,vf=0,Qd=1,tp=2,Ni=0,ep=1,np=2,ip=3,oh=4,sp=5,rp=6,op=7;var yf=300,sr=301,rr=302,Xc=303,qc=304,Da=306,or=1e3,hs=1001,$c=1002,Mn=1003,ap=1004;var To=1005;var yn=1006,ec=1007;var us=1008;var pi=1009,Mf=1010,bf=1011,Xr=1012,ah=1013,fs=1014,Cn=1015,Ms=1016,ch=1017,lh=1018,ar=1020,Sf=35902,wf=1021,Tf=1022,Bn=1023,Af=1024,Ef=1025,tr=1026,cr=1027,pr=1028,hh=1029,Cf=1030,uh=1031;var fh=1033,ea=33776,na=33777,ia=33778,sa=33779,Yc=35840,Zc=35841,Jc=35842,Kc=35843,jc=36196,Qc=37492,tl=37496,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,cl=37815,ll=37816,hl=37817,ul=37818,fl=37819,dl=37820,pl=37821,ra=36492,ml=36494,gl=36495,Rf=36283,xl=36284,_l=36285,vl=36286;var oa=2300,yl=2301,nc=2302,au=2400,cu=2401,lu=2402;var cp=3200,dh=3201;var If=0,lp=1,Ui="",We="srgb",mr="srgb-linear",Na="linear",le="srgb";var Ns=7680;var hu=519,hp=512,up=513,fp=514,Pf=515,dp=516,pp=517,mp=518,gp=519,uu=35044,za=35048;var fu="300 es",fi=2e3,aa=2001,Fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,Ml=180/Math.PI;function gr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function xp(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function Pr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function un(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var gt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Gt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],g=s[3],m=s[6],b=s[1],y=s[4],_=s[7],I=s[2],C=s[5],P=s[8];return r[0]=o*x+a*b+c*I,r[3]=o*g+a*y+c*C,r[6]=o*m+a*_+c*P,r[1]=l*x+h*b+u*I,r[4]=l*g+h*y+u*C,r[7]=l*m+h*_+u*P,r[2]=d*x+f*b+p*I,r[5]=d*g+f*y+p*C,r[8]=d*m+f*_+p*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(rc.makeScale(t,e)),this}rotate(t){return this.premultiply(rc.makeRotation(-t)),this}translate(t,e){return this.premultiply(rc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},rc=new Gt;function Lf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){let i=ca("canvas");return i.style.display="block",i}var du={};function Or(i){i in du||(du[i]=!0,console.warn(i))}function vp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function yp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=er(i.r),i.g=er(i.g),i.b=er(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?Na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var pu=[.64,.33,.3,.6,.15,.06],mu=[.2126,.7152,.0722],gu=[.3127,.329],xu=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[mr]:{primaries:pu,whitePoint:gu,transfer:Na,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:mu,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:pu,whitePoint:gu,transfer:le,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:mu,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});var zs,bl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zs===void 0&&(zs=ca("canvas")),zs.width=t.width,zs.height=t.height;let n=zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ca("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(di(e[n]/255)*255):e[n]=di(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,la=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oc(s[o].image)):r.push(oc(s[o]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Sp=0,fn=class i extends Fi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hs,s=hs,r=yn,o=us,a=Bn,c=pi,l=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=gr(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case or:t.x=t.x-Math.floor(t.x);break;case hs:t.x=t.x<0?0:1;break;case $c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case or:t.y=t.y-Math.floor(t.y);break;case hs:t.y=t.y<0?0:1;break;case $c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=yf;fn.DEFAULT_ANISOTROPY=1;var Ce=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(f+1)/2,I=(m+1)/2,C=(h+d)/4,P=(u+x)/4,T=(p+g)/4;return y>_&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=P/n):_>I?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=C/s,r=T/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=T/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Fi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new la(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vn=class extends Sl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ha=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=p,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==p){let g=1-a,m=c*d+l*f+h*p+u*x,b=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let I=Math.sqrt(y),C=Math.atan2(I,m*b);g=Math.sin(g*C)/I,a=Math.sin(a*C)/I}let _=a*b;if(c=c*g+d*_,l=l*g+f*_,h=h*g+p*_,u=u*g+x*_,g===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return t[e]=a*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-a*f,t[e+2]=l*p+h*f+a*d-c*u,t[e+3]=h*p-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ac=new U,vu=new Hn,mi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(t.matrixWorld),this.expandByPoint(Fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fn),Fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Eo.subVectors(this.max,Lr),Fs.subVectors(t.a,Lr),ks.subVectors(t.b,Lr),Os.subVectors(t.c,Lr),Ei.subVectors(ks,Fs),Ci.subVectors(Os,ks),ts.subVectors(Fs,Os);let e=[0,-Ei.z,Ei.y,0,-Ci.z,Ci.y,0,-ts.z,ts.y,Ei.z,0,-Ei.x,Ci.z,0,-Ci.x,ts.z,0,-ts.x,-Ei.y,Ei.x,0,-Ci.y,Ci.x,0,-ts.y,ts.x,0];return!cc(e,Fs,ks,Os,Eo)||(e=[1,0,0,0,1,0,0,0,1],!cc(e,Fs,ks,Os,Eo))?!1:(Co.crossVectors(Ei,Ci),e=[Co.x,Co.y,Co.z],cc(e,Fs,ks,Os,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},si=[new U,new U,new U,new U,new U,new U,new U,new U],Fn=new U,Ao=new mi,Fs=new U,ks=new U,Os=new U,Ei=new U,Ci=new U,ts=new U,Lr=new U,Eo=new U,Co=new U,es=new U;function cc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=t.dot(es),l=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var wp=new mi,Ur=new U,lc=new U,gi=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(lc)),this.expandByPoint(Ur.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new U,hc=new U,Ro=new U,Ri=new U,uc=new U,Io=new U,fc=new U,qr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),Ro.copy(e).sub(t).normalize(),Ri.copy(this.origin).sub(hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ro),a=Ri.dot(this.direction),c=-Ri.dot(Ro),l=Ri.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*c-a,d=o*a-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(Ro,d),f}intersectSphere(t,e){ri.subVectors(t.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){uc.subVectors(e,t),Io.subVectors(n,t),fc.crossVectors(uc,Io);let o=this.direction.dot(fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ri.subVectors(this.origin,t);let c=a*this.direction.dot(Io.crossVectors(Ri,Io));if(c<0)return null;let l=a*this.direction.dot(uc.cross(Ri));if(l<0||c+l>o)return null;let h=-a*Ri.dot(fc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=p+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d+x*a,e[4]=p*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-p,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,p=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tp,t,Ap)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ii.crossVectors(n,_n),Ii.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ii.crossVectors(n,_n)),Ii.normalize(),Po.crossVectors(_n,Ii),s[0]=Ii.x,s[4]=Po.x,s[8]=_n.x,s[1]=Ii.y,s[5]=Po.y,s[9]=_n.y,s[2]=Ii.z,s[6]=Po.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],g=n[10],m=n[14],b=n[3],y=n[7],_=n[11],I=n[15],C=s[0],P=s[4],T=s[8],M=s[12],v=s[1],E=s[5],N=s[9],L=s[13],D=s[2],G=s[6],B=s[10],j=s[14],H=s[3],ot=s[7],lt=s[11],xt=s[15];return r[0]=o*C+a*v+c*D+l*H,r[4]=o*P+a*E+c*G+l*ot,r[8]=o*T+a*N+c*B+l*lt,r[12]=o*M+a*L+c*j+l*xt,r[1]=h*C+u*v+d*D+f*H,r[5]=h*P+u*E+d*G+f*ot,r[9]=h*T+u*N+d*B+f*lt,r[13]=h*M+u*L+d*j+f*xt,r[2]=p*C+x*v+g*D+m*H,r[6]=p*P+x*E+g*G+m*ot,r[10]=p*T+x*N+g*B+m*lt,r[14]=p*M+x*L+g*j+m*xt,r[3]=b*C+y*v+_*D+I*H,r[7]=b*P+y*E+_*G+I*ot,r[11]=b*T+y*N+_*B+I*lt,r[15]=b*M+y*L+_*j+I*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],g=t[14],m=t[15],b=u*g*l-x*d*l+x*c*f-a*g*f-u*c*m+a*d*m,y=p*d*l-h*g*l-p*c*f+o*g*f+h*c*m-o*d*m,_=h*x*l-p*u*l+p*a*f-o*x*f-h*a*m+o*u*m,I=p*u*c-h*x*c-p*a*d+o*x*d+h*a*g-o*u*g,C=e*b+n*y+s*_+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return t[0]=b*P,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*m-n*d*m)*P,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*m+n*c*m)*P,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*P,t[4]=y*P,t[5]=(h*g*r-p*d*r+p*s*f-e*g*f-h*s*m+e*d*m)*P,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*m-e*c*m)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*P,t[8]=_*P,t[9]=(p*u*r-h*x*r-p*n*f+e*x*f+h*n*m-e*u*m)*P,t[10]=(o*x*r-p*a*r+p*n*l-e*x*l-o*n*m+e*a*m)*P,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*P,t[12]=I*P,t[13]=(h*x*s-p*u*s+p*n*d-e*x*d-h*n*g+e*u*g)*P,t[14]=(p*a*s-o*x*s-p*n*c+e*x*c+o*n*g-e*a*g)*P,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,p=r*u,x=o*h,g=o*u,m=a*u,b=c*l,y=c*h,_=c*u,I=n.x,C=n.y,P=n.z;return s[0]=(1-(x+m))*I,s[1]=(f+_)*I,s[2]=(p-y)*I,s[3]=0,s[4]=(f-_)*C,s[5]=(1-(d+m))*C,s[6]=(g+b)*C,s[7]=0,s[8]=(p+y)*P,s[9]=(g-b)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let l=1/r,h=1/o,u=1/a;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,p;if(a===fi)f=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===aa)f=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,p,x;if(a===fi)p=(o+r)*u,x=-2*u;else if(a===aa)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bs=new U,kn=new Qt,Tp=new U(0,0,0),Ap=new U(1,1,1),Ii=new U,Po=new U,_n=new U,yu=new Qt,Mu=new Hn,Rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var ua=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ep=0,bu=new U,Vs=new Hn,oi=new Qt,Lo=new U,Dr=new U,Cp=new U,Rp=new Hn,Su=new U(1,0,0),wu=new U(0,1,0),Tu=new U(0,0,1),Au={type:"added"},Ip={type:"removed"},Hs={type:"childadded",child:null},dc={type:"childremoved",child:null},qe=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Rn,n=new Hn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Gt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lo.copy(t):Lo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(Dr,Lo,this.up):oi.lookAt(Lo,Dr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(oi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new U(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=new U,ai=new U,pc=new U,ci=new U,Gs=new U,Ws=new U,Eu=new U,mc=new U,gc=new U,xc=new U,_c=new Ce,vc=new Ce,yc=new Ce,cs=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),On.subVectors(t,e),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){On.subVectors(s,e),ai.subVectors(n,e),pc.subVectors(t,e);let o=On.dot(On),a=On.dot(ai),c=On.dot(pc),l=ai.dot(ai),h=ai.dot(pc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,p=(o*h-a*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return _c.setScalar(0),vc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(_c,r.x),o.addScaledVector(vc,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(t,e,n,s){return On.subVectors(n,e),ai.subVectors(t,e),On.cross(ai).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Gs.subVectors(s,n),Ws.subVectors(r,n),mc.subVectors(t,n);let c=Gs.dot(mc),l=Ws.dot(mc);if(c<=0&&l<=0)return e.copy(n);gc.subVectors(t,s);let h=Gs.dot(gc),u=Ws.dot(gc);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Gs,o);xc.subVectors(t,r);let f=Gs.dot(xc),p=Ws.dot(xc);if(p>=0&&f<=p)return e.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(Ws,a);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Eu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Eu,a);let m=1/(g+x+d);return o=x*m,a=d*m,e.copy(n).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function Mc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=xp(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mc(o,r,t+1/3),this.g=Mc(o,r,t),this.b=Mc(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Uf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=di(t.r),this.g=di(t.g),this.b=di(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ne.fromWorkingColorSpace(Qe.copy(this),t),Math.round(Ve(Qe.r*255,0,255))*65536+Math.round(Ve(Qe.g*255,0,255))*256+Math.round(Ve(Qe.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Qe.copy(this),e);let n=Qe.r,s=Qe.g,r=Qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Qe.copy(this),e),t.r=Qe.r,t.g=Qe.g,t.b=Qe.b,t}getStyle(t=We){ne.fromWorkingColorSpace(Qe.copy(this),t);let e=Qe.r,n=Qe.g,s=Qe.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Uo);let n=sc(Pi.h,Uo.h,e),s=sc(Pi.s,Uo.s,e),r=sc(Pi.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qe=new Pt;Pt.NAMES=Uf;var Pp=0,xi=class extends Fi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=gr(),this.name="",this.blending=Qs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zc,this.blendDst=Fc,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==zc&&(n.blendSrc=this.blendSrc),this.blendDst!==Fc&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ki=class extends xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ui=Lp();function Lp(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function Up(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Ve(i,-65504,65504),ui.floatView[0]=i;let t=ui.uint32View[0],e=t>>23&511;return ui.baseTable[e]+((t&8388607)>>ui.shiftTable[e])}function Dp(i){let t=i>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[t]+(i&1023)]+ui.exponentTable[t],ui.floatView[0]}var Df={toHalfFloat:Up,fromHalfFloat:Dp},Pe=new U,Do=new gt,de=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uu,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Do.fromBufferAttribute(this,e),Do.applyMatrix3(t),this.setXY(e,Do.x,Do.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=un(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pr(e,this.array)),e}setX(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pr(e,this.array)),e}setY(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pr(e,this.array)),e}setW(t,e){return this.normalized&&(e=un(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=un(e,this.array),n=un(n,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uu&&(t.usage=this.usage),t}};var fa=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var da=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=0,En=new Qt,bc=new qe,Xs=new U,vn=new mi,Nr=new mi,Be=new U,_e=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lf(t)?da:fa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Gt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return bc.lookAt(t),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(vn.min,Nr.min),vn.expandByPoint(Be),Be.addVectors(vn.max,Nr.max),vn.expandByPoint(Be)):(vn.expandByPoint(Nr.min),vn.expandByPoint(Nr.max))}vn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(Xs.fromBufferAttribute(t,l),Be.add(Xs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new U,c[T]=new U;let l=new U,h=new U,u=new U,d=new gt,f=new gt,p=new gt,x=new U,g=new U;function m(T,M,v){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,T),f.fromBufferAttribute(r,M),p.fromBufferAttribute(r,v),h.sub(l),u.sub(l),f.sub(d),p.sub(d);let E=1/(f.x*p.y-p.x*f.y);isFinite(E)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(E),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(E),a[T].add(x),a[M].add(x),a[v].add(x),c[T].add(g),c[M].add(g),c[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,M=b.length;T<M;++T){let v=b[T],E=v.start,N=v.count;for(let L=E,D=E+N;L<D;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let y=new U,_=new U,I=new U,C=new U;function P(T){I.fromBufferAttribute(s,T),C.copy(I);let M=a[T];y.copy(M),y.sub(I.multiplyScalar(I.dot(M))).normalize(),_.crossVectors(C,M);let E=_.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,E)}for(let T=0,M=b.length;T<M;++T){let v=b[T],E=v.start,N=v.count;for(let L=E,D=E+N;L<D;L+=3)P(t.getX(L+0)),P(t.getX(L+1)),P(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new de(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cu=new Qt,ns=new qr,No=new gi,Ru=new U,zo=new U,Fo=new U,ko=new U,Sc=new U,Oo=new U,Iu=new U,Bo=new U,Me=class extends qe{constructor(t=new _e,e=new ki){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Oo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Sc.fromBufferAttribute(u,t),o?Oo.addScaledVector(Sc,h):Oo.addScaledVector(Sc.sub(e),h))}e.add(Oo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(No.containsPoint(ns.origin)===!1&&(ns.intersectSphere(No,Ru)===null||ns.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,I=y;_<I;_+=3){let C=a.getX(_),P=a.getX(_+1),T=a.getX(_+2);s=Vo(this,m,t,n,l,h,u,C,P,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Vo(this,o,t,n,l,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=o[g.materialIndex],b=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=b,I=y;_<I;_+=3){let C=_,P=_+1,T=_+2;s=Vo(this,m,t,n,l,h,u,C,P,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let b=g,y=g+1,_=g+2;s=Vo(this,o,t,n,l,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function zp(i,t,e,n,s,r,o,a){let c;if(t.side===tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===zi,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Bo);return l<e.near||l>e.far?null:{distance:l,point:Bo.clone(),object:i}}function Vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,zo),i.getVertexPosition(c,Fo),i.getVertexPosition(l,ko);let h=zp(i,t,e,n,zo,Fo,ko,Iu);if(h){let u=new U;cs.getBarycoord(Iu,zo,Fo,ko,u),s&&(h.uv=cs.getInterpolatedAttribute(s,a,c,l,u,new gt)),r&&(h.uv1=cs.getInterpolatedAttribute(r,a,c,l,u,new gt)),o&&(h.normal=cs.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new U,materialIndex:0};cs.getNormal(zo,Fo,ko,d.normal),h.face=d,h.barycoord=u}return h}var Oi=class i extends _e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new qt(l,3)),this.setAttribute("normal",new qt(h,3)),this.setAttribute("uv",new qt(u,2));function p(x,g,m,b,y,_,I,C,P,T,M){let v=_/P,E=I/T,N=_/2,L=I/2,D=C/2,G=P+1,B=T+1,j=0,H=0,ot=new U;for(let lt=0;lt<B;lt++){let xt=lt*E-L;for(let Bt=0;Bt<G;Bt++){let se=Bt*v-N;ot[x]=se*b,ot[g]=xt*y,ot[m]=D,l.push(ot.x,ot.y,ot.z),ot[x]=0,ot[g]=0,ot[m]=C>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Bt/P),u.push(1-lt/T),j+=1}}for(let lt=0;lt<T;lt++)for(let xt=0;xt<P;xt++){let Bt=d+xt+G*lt,se=d+xt+G*(lt+1),K=d+(xt+1)+G*(lt+1),at=d+(xt+1)+G*lt;c.push(Bt,se,at),c.push(se,K,at),H+=6}a.addGroup(f,H,M),f+=H,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){let t={};for(let e=0;e<i.length;e++){let n=lr(i[e]);for(let s in n)t[s]=n[s]}return t}function Fp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var kp={clone:lr,merge:nn},Op=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,dn=class extends xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Op,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Fp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},pa=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new U,Pu=new gt,Lu=new gt,Xe=class extends pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ml*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ml*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Li.x,Li.y).multiplyScalar(-t/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-t/Li.z)}getViewSize(t,e){return this.getViewBounds(t,Pu,Lu),e.subVectors(Lu,Pu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,$s=1,Tl=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(qs,$s,t,e);s.layers=this.layers,this.add(s);let r=new Xe(qs,$s,t,e);r.layers=this.layers,this.add(r);let o=new Xe(qs,$s,t,e);o.layers=this.layers,this.add(o);let a=new Xe(qs,$s,t,e);a.layers=this.layers,this.add(a);let c=new Xe(qs,$s,t,e);c.layers=this.layers,this.add(c);let l=new Xe(qs,$s,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ma=class extends fn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:sr,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Al=class extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ma(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Oi(5,5,5),r=new dn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Di});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=yn),new Tl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},wc=new U,Vp=new U,Hp=new Gt,hi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=wc.subVectors(n,e).cross(Vp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Hp.getNormalMatrix(t),s=this.coplanarPoint(wc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},is=new gi,Ho=new U,$r=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],p=s[9],x=s[10],g=s[11],m=s[12],b=s[13],y=s[14],_=s[15];if(n[0].setComponents(c-r,d-l,g-f,_-m).normalize(),n[1].setComponents(c+r,d+l,g+f,_+m).normalize(),n[2].setComponents(c+o,d+h,g+p,_+b).normalize(),n[3].setComponents(c-o,d-h,g-p,_-b).normalize(),n[4].setComponents(c-a,d-u,g-x,_-y).normalize(),e===fi)n[5].setComponents(c+a,d+u,g+x,_+y).normalize();else if(e===aa)n[5].setComponents(a,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){return is.center.set(0,0,0),is.radius=.7071067811865476,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bn=class i extends _e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let b=m*d-o;for(let y=0;y<l;y++){let _=y*u-r;p.push(_,-b,0),x.push(0,0,1),g.push(y/a),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<a;b++){let y=b+l*m,_=b+l*(m+1),I=b+1+l*(m+1),C=b+1+l*m;f.push(y,_,C),f.push(_,I,C)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,im=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,sm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,dm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,pm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,mm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Hm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ym=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Qm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,l0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,v0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,R0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,P0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,F0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,k0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,J0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,j0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ng=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ug=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,pg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,_g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,yg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,bg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:Wp,alphahash_pars_fragment:Xp,alphamap_fragment:qp,alphamap_pars_fragment:$p,alphatest_fragment:Yp,alphatest_pars_fragment:Zp,aomap_fragment:Jp,aomap_pars_fragment:Kp,batching_pars_vertex:jp,batching_vertex:Qp,begin_vertex:tm,beginnormal_vertex:em,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:am,clipping_planes_vertex:cm,color_fragment:lm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,cube_uv_reflection_fragment:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:_m,emissivemap_pars_fragment:vm,colorspace_fragment:ym,colorspace_pars_fragment:Mm,envmap_fragment:bm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:wm,envmap_pars_vertex:Tm,envmap_physical_pars_fragment:zm,envmap_vertex:Am,fog_vertex:Em,fog_pars_vertex:Cm,fog_fragment:Rm,fog_pars_fragment:Im,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Um,lights_lambert_pars_fragment:Dm,lights_pars_begin:Nm,lights_toon_fragment:Fm,lights_toon_pars_fragment:km,lights_phong_fragment:Om,lights_phong_pars_fragment:Bm,lights_physical_fragment:Vm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Gm,lights_fragment_maps:Wm,lights_fragment_end:Xm,logdepthbuf_fragment:qm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Ym,logdepthbuf_vertex:Zm,map_fragment:Jm,map_pars_fragment:Km,map_particle_fragment:jm,map_particle_pars_fragment:Qm,metalnessmap_fragment:t0,metalnessmap_pars_fragment:e0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:o0,normal_fragment_begin:a0,normal_fragment_maps:c0,normal_pars_fragment:l0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:_0,premultiplied_alpha_fragment:v0,project_vertex:y0,dithering_fragment:M0,dithering_pars_fragment:b0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:E0,shadowmask_pars_fragment:C0,skinbase_vertex:R0,skinning_pars_vertex:I0,skinning_vertex:P0,skinnormal_vertex:L0,specularmap_fragment:U0,specularmap_pars_fragment:D0,tonemapping_fragment:N0,tonemapping_pars_fragment:z0,transmission_fragment:F0,transmission_pars_fragment:k0,uv_pars_fragment:O0,uv_pars_vertex:B0,uv_vertex:V0,worldpos_vertex:H0,background_vert:G0,background_frag:W0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:$0,cube_frag:Y0,depth_vert:Z0,depth_frag:J0,distanceRGBA_vert:K0,distanceRGBA_frag:j0,equirect_vert:Q0,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:og,meshmatcap_vert:ag,meshmatcap_frag:cg,meshnormal_vert:lg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:_g,shadow_vert:vg,shadow_frag:yg,sprite_vert:Mg,sprite_frag:bg},ct={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},Zn={basic:{uniforms:nn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:nn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:nn([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:nn([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:nn([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:nn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:nn([ct.points,ct.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:nn([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:nn([ct.common,ct.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:nn([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:nn([ct.sprite,ct.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:nn([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:nn([ct.lights,ct.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Zn.physical={uniforms:nn([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Go={r:0,b:0,g:0},ss=new Rn,Sg=new Qt;function wg(i,t,e,n,s,r,o){let a=new Pt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function p(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function x(b){let y=!1,_=p(b);_===null?m(a,c):_&&_.isColor&&(m(_,1),y=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(b,y){let _=p(y);_&&(_.isCubeTexture||_.mapping===Da)?(h===void 0&&(h=new Me(new Oi(1,1,1),new dn({name:"BackgroundCubeMaterial",uniforms:lr(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ss.copy(y.backgroundRotation),ss.x*=-1,ss.y*=-1,ss.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sg.makeRotationFromEuler(ss)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==le,(u!==_||d!==_.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Me(new bn(2,2),new dn({name:"BackgroundMaterial",uniforms:lr(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ne.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,y){b.getRGB(Go,Nf(i)),n.buffers.color.setClear(Go.r,Go.g,Go.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,m(a,c)},render:x,addToRenderList:g}}function Tg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,E,N,L,D){let G=!1,B=u(L,N,E);r!==B&&(r=B,l(r.object)),G=f(v,L,N,D),G&&p(v,L,N,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(v,E,N,L),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,E,N){let L=N.wireframe===!0,D=n[v.id];D===void 0&&(D={},n[v.id]=D);let G=D[E.id];G===void 0&&(G={},D[E.id]=G);let B=G[L];return B===void 0&&(B=d(c()),G[L]=B),B}function d(v){let E=[],N=[],L=[];for(let D=0;D<e;D++)E[D]=0,N[D]=0,L[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:N,attributeDivisors:L,object:v,attributes:{},index:null}}function f(v,E,N,L){let D=r.attributes,G=E.attributes,B=0,j=N.getAttributes();for(let H in j)if(j[H].location>=0){let lt=D[H],xt=G[H];if(xt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(xt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(xt=v.instanceColor)),lt===void 0||lt.attribute!==xt||xt&&lt.data!==xt.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function p(v,E,N,L){let D={},G=E.attributes,B=0,j=N.getAttributes();for(let H in j)if(j[H].location>=0){let lt=G[H];lt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor));let xt={};xt.attribute=lt,lt&&lt.data&&(xt.data=lt.data),D[H]=xt,B++}r.attributes=D,r.attributesNum=B,r.index=L}function x(){let v=r.newAttributes;for(let E=0,N=v.length;E<N;E++)v[E]=0}function g(v){m(v,0)}function m(v,E){let N=r.newAttributes,L=r.enabledAttributes,D=r.attributeDivisors;N[v]=1,L[v]===0&&(i.enableVertexAttribArray(v),L[v]=1),D[v]!==E&&(i.vertexAttribDivisor(v,E),D[v]=E)}function b(){let v=r.newAttributes,E=r.enabledAttributes;for(let N=0,L=E.length;N<L;N++)E[N]!==v[N]&&(i.disableVertexAttribArray(N),E[N]=0)}function y(v,E,N,L,D,G,B){B===!0?i.vertexAttribIPointer(v,E,N,D,G):i.vertexAttribPointer(v,E,N,L,D,G)}function _(v,E,N,L){x();let D=L.attributes,G=N.getAttributes(),B=E.defaultAttributeValues;for(let j in G){let H=G[j];if(H.location>=0){let ot=D[j];if(ot===void 0&&(j==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),j==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),ot!==void 0){let lt=ot.normalized,xt=ot.itemSize,Bt=t.get(ot);if(Bt===void 0)continue;let se=Bt.buffer,K=Bt.type,at=Bt.bytesPerElement,Et=K===i.INT||K===i.UNSIGNED_INT||ot.gpuType===ah;if(ot.isInterleavedBufferAttribute){let ut=ot.data,Nt=ut.stride,Ot=ot.offset;if(ut.isInstancedInterleavedBuffer){for(let Yt=0;Yt<H.locationSize;Yt++)m(H.location+Yt,ut.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Yt=0;Yt<H.locationSize;Yt++)g(H.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Yt=0;Yt<H.locationSize;Yt++)y(H.location+Yt,xt/H.locationSize,K,lt,Nt*at,(Ot+xt/H.locationSize*Yt)*at,Et)}else{if(ot.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)m(H.location+ut,ot.meshPerAttribute);v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ut=0;ut<H.locationSize;ut++)g(H.location+ut);i.bindBuffer(i.ARRAY_BUFFER,se);for(let ut=0;ut<H.locationSize;ut++)y(H.location+ut,xt/H.locationSize,K,lt,xt*at,xt/H.locationSize*ut*at,Et)}}else if(B!==void 0){let lt=B[j];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(H.location,lt);break;case 3:i.vertexAttrib3fv(H.location,lt);break;case 4:i.vertexAttrib4fv(H.location,lt);break;default:i.vertexAttrib1fv(H.location,lt)}}}}b()}function I(){T();for(let v in n){let E=n[v];for(let N in E){let L=E[N];for(let D in L)h(L[D].object),delete L[D];delete E[N]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;let E=n[v.id];for(let N in E){let L=E[N];for(let D in L)h(L[D].object),delete L[D];delete E[N]}delete n[v.id]}function P(v){for(let E in n){let N=n[E];if(N[v.id]===void 0)continue;let L=N[v.id];for(let D in L)h(L[D].object),delete L[D];delete N[v.id]}}function T(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Ag(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<l.length;p++)o(l[p],h[p],d[p]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*d[x];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Bn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let T=P===Ms&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==pi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Cn&&!T)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:I,maxSamples:C}}function Cg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new hi,a=new Gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,y=b*4,_=m.clippingState||null;c.value=_,_=h(p,d,y,f);for(let I=0;I!==y;++I)_[I]=e[I];m.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,_=f;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(g,_),g[_+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Rg(i){let t=new WeakMap;function e(o,a){return a===Xc?o.mapping=sr:a===qc&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xc||a===qc)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Al(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ga=class extends pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Js=4,Uu=[.125,.215,.35,.446,.526,.582],ls=20,Tc=new ga,Du=new Pt,Ac=null,Ec=0,Cc=0,Rc=!1,os=(1+Math.sqrt(5))/2,Ys=1/os,Nu=[new U(-os,Ys,0),new U(os,Ys,0),new U(-Ys,0,os),new U(Ys,0,os),new U(0,os,-Ys),new U(0,os,Ys),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],hr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ac=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ku(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Ec,Cc),this._renderer.xr.enabled=Rc,t.scissorTest=!1,Wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===sr||t.mapping===rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Ec=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Ms,format:Bn,colorSpace:mr,depthBuffer:!1},s=zu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ig(r)),this._blurMaterial=Pg(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,s){let a=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Du),h.toneMapping=Ni,h.autoClear=!1;let f=new ki({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),p=new Me(new Oi,f),x=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,x=!0):(f.color.copy(Du),x=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):b===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let y=this._cubeSize;Wo(s,b*y,m>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(p,a),h.render(t,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===sr||t.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ku()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Wo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nu[(s-r-1)%Nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ls-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ls;g>ls&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ls}`);let m=[],b=0;for(let P=0;P<ls;++P){let T=P/x,M=Math.exp(-T*T/2);m.push(M),P===0?b+=M:P<g&&(b+=2*M)}for(let P=0;P<m.length;P++)m[P]=m[P]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=p,d.mipInt.value=y-n;let _=this._sizeLods[s],I=3*_*(s>y-Js?s-y+Js:0),C=4*(this._cubeSize-_);Wo(e,I,C,3*_,2*_),c.setRenderTarget(e),c.render(u,Tc)}};function Ig(i){let t=[],e=[],n=[],s=i,r=i-Js+1+Uu.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Js?c=Uu[o-i+Js-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,p=6,x=3,g=2,m=1,b=new Float32Array(x*p*f),y=new Float32Array(g*p*f),_=new Float32Array(m*p*f);for(let C=0;C<f;C++){let P=C%3*2/3-1,T=C>2?0:-1,M=[P,T,0,P+2/3,T,0,P+2/3,T+1,0,P,T,0,P+2/3,T+1,0,P,T+1,0];b.set(M,x*p*C),y.set(d,g*p*C);let v=[C,C,C,C,C,C];_.set(v,m*p*C)}let I=new _e;I.setAttribute("position",new de(b,x)),I.setAttribute("uv",new de(y,g)),I.setAttribute("faceIndex",new de(_,m)),t.push(I),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zu(i,t,e){let n=new Vn(i,t,e);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Pg(i,t,e){let n=new Float32Array(ls),s=new U(0,1,0);return new dn({name:"SphericalGaussianBlur",defines:{n:ls,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function Fu(){return new dn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ku(){return new dn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xc||c===qc,h=c===sr||c===rr;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new hr(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new hr(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Ug(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);for(let p in d.morphAttributes){let x=d.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let p in f){let x=f[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,p=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let y=0,_=b.length;y<_;y+=3){let I=b[y+0],C=b[y+1],P=b[y+2];d.push(I,C,C,P,P,I)}}else if(p!==void 0){let b=p.array;x=p.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let I=y+0,C=y+1,P=y+2;d.push(I,C,C,P,P,I)}}else return;let g=new(Lf(d)?da:fa)(d,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Ng(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,d*o,p),e.update(f,n,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=f[m];e.update(g,n,1)}function u(d,f,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,p);let m=0;for(let b=0;b<p;b++)m+=f[b]*x[b];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,t,e){let n=new WeakMap,s=new Ce;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let M=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,I=1;_>t.maxTextureSize&&(I=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let C=new Float32Array(_*I*4*u),P=new ha(C,_,I,u);P.type=Cn,P.needsUpdate=!0;let T=y*4;for(let v=0;v<u;v++){let E=g[v],N=m[v],L=b[v],D=_*I*4*v;for(let G=0;G<E.count;G++){let B=G*T;f===!0&&(s.fromBufferAttribute(E,G),C[D+B+0]=s.x,C[D+B+1]=s.y,C[D+B+2]=s.z,C[D+B+3]=0),p===!0&&(s.fromBufferAttribute(N,G),C[D+B+4]=s.x,C[D+B+5]=s.y,C[D+B+6]=s.z,C[D+B+7]=0),x===!0&&(s.fromBufferAttribute(L,G),C[D+B+8]=s.x,C[D+B+9]=s.y,C[D+B+10]=s.z,C[D+B+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new gt(_,I)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function kg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var xa=class extends fn{constructor(t,e,n,s,r,o,a,c,l,h=tr){if(h!==tr&&h!==cr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===tr&&(n=fs),n===void 0&&h===cr&&(n=ar),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Mn,this.minFilter=c!==void 0?c:Mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ff=new fn,Ou=new xa(1,1),kf=new ha,Of=new wl,Bf=new ma,Bu=[],Vu=[],Hu=new Float32Array(16),Gu=new Float32Array(9),Wu=new Float32Array(4);function xr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bu[s];if(r===void 0&&(r=new Float32Array(s),Bu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ke(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fa(i,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),ke(e,t)}}function Vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),ke(e,t)}}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),ke(e,t)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Wu.set(n),i.uniformMatrix2fv(this.addr,!1,Wu),ke(e,n)}}function Wg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Gu.set(n),i.uniformMatrix3fv(this.addr,!1,Gu),ke(e,n)}}function Xg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ke(e,t)}else{if(Fe(e,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),ke(e,n)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),ke(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),ke(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),ke(e,t)}}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),ke(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),ke(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),ke(e,t)}}function tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=Pf,r=Ou):r=Ff,e.setTexture2D(t||r,s)}function ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Of,s)}function nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bf,s)}function ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kf,s)}function sx(i){switch(i){case 5126:return Og;case 35664:return Bg;case 35665:return Vg;case 35666:return Hg;case 35674:return Gg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return $g;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return Kg;case 36295:return jg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,t){i.uniform1fv(this.addr,t)}function ox(i,t){let e=xr(t,this.size,2);i.uniform2fv(this.addr,e)}function ax(i,t){let e=xr(t,this.size,3);i.uniform3fv(this.addr,e)}function cx(i,t){let e=xr(t,this.size,4);i.uniform4fv(this.addr,e)}function lx(i,t){let e=xr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hx(i,t){let e=xr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ux(i,t){let e=xr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function fx(i,t){i.uniform1iv(this.addr,t)}function dx(i,t){i.uniform2iv(this.addr,t)}function px(i,t){i.uniform3iv(this.addr,t)}function mx(i,t){i.uniform4iv(this.addr,t)}function gx(i,t){i.uniform1uiv(this.addr,t)}function xx(i,t){i.uniform2uiv(this.addr,t)}function _x(i,t){i.uniform3uiv(this.addr,t)}function vx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ff,r[o])}function Mx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Of,r[o])}function bx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Bf,r[o])}function Sx(i,t,e){let n=this.cache,s=t.length,r=Fa(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),ke(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kf,r[o])}function wx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return cx;case 35674:return lx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return bx;case 36289:case 36303:case 36311:case 36292:return Sx}}var El=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}},Cl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wx(e.type)}},Rl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function Xu(i,t){i.seq.push(t),i.map[t.id]=t}function Tx(i,t,e){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),o=Ic.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Xu(e,l===void 0?new El(a,i,t):new Cl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Rl(a),Xu(e,u)),e=u}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Tx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ax=37297,Ex=0;function Cx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var $u=new Gt;function Rx(i){ne._getMatrix($u,ne.workingColorSpace,i);let t=`mat3( ${$u.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Cx(i.getShaderSource(t),o)}else return s}function Ix(i,t){let e=Rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Px(i,t){let e;switch(t){case ep:e="Linear";break;case np:e="Reinhard";break;case ip:e="Cineon";break;case oh:e="ACESFilmic";break;case rp:e="AgX";break;case op:e="Neutral";break;case sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xo=new U;function Lx(){ne.getLuminanceCoefficients(Xo);let i=Xo.x.toFixed(4),t=Xo.y.toFixed(4),e=Xo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Dx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function Zu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Il(i){return i.replace(zx,kx)}var Fx=new Map;function kx(i,t){let e=Xt[t];if(e===void 0){let n=Fx.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Il(e)}var Ox=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ku(i){return i.replace(Ox,Bx)}function Bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ju(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Hx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:t="ENVMAP_TYPE_CUBE";break;case Da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===rr&&(t="ENVMAP_MODE_REFRACTION"),t}function Wx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vf:t="ENVMAP_BLENDING_MULTIPLY";break;case Qd:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function Xx(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Vx(e),l=Hx(e),h=Gx(e),u=Wx(e),d=Xx(e),f=Ux(e),p=Dx(r),x=s.createProgram(),g,m,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(g=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[ju(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?Px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=Il(o),o=Zu(o,e),o=Ju(o,e),a=Il(a),a=Zu(a,e),a=Ju(a,e),o=Ku(o),a=Ku(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=b+g+o,_=b+m+a,I=qu(s,s.VERTEX_SHADER,y),C=qu(s,s.FRAGMENT_SHADER,_);s.attachShader(x,I),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(E){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(x).trim(),L=s.getShaderInfoLog(I).trim(),D=s.getShaderInfoLog(C).trim(),G=!0,B=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,C);else{let j=Yu(s,I,"vertex"),H=Yu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+j+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||D==="")&&(B=!1);B&&(E.diagnostics={runnable:G,programLog:N,vertexShader:{log:L,prefix:g},fragmentShader:{log:D,prefix:m}})}s.deleteShader(I),s.deleteShader(C),T=new nr(s,x),M=Nx(s,x)}let T;this.getUniforms=function(){return T===void 0&&P(this),T};let M;this.getAttributes=function(){return M===void 0&&P(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Ax)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ex++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=C,this}var $x=0,Pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ll(t),e.set(t,n)),n}},Ll=class{constructor(t){this.id=$x++,this.code=t,this.usedTimes=0}};function Yx(i,t,e,n,s,r,o){let a=new ua,c=new Pl,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,v,E,N,L){let D=N.fog,G=L.geometry,B=M.isMeshStandardMaterial?N.environment:null,j=(M.isMeshStandardMaterial?e:t).get(M.envMap||B),H=j&&j.mapping===Da?j.image.height:null,ot=p[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xt=lt!==void 0?lt.length:0,Bt=0;G.morphAttributes.position!==void 0&&(Bt=1),G.morphAttributes.normal!==void 0&&(Bt=2),G.morphAttributes.color!==void 0&&(Bt=3);let se,K,at,Et;if(ot){let ce=Zn[ot];se=ce.vertexShader,K=ce.fragmentShader}else se=M.vertexShader,K=M.fragmentShader,c.update(M),at=c.getVertexShaderID(M),Et=c.getFragmentShaderID(M);let ut=i.getRenderTarget(),Nt=i.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,Yt=L.isBatchedMesh===!0,we=!!M.map,te=!!M.matcap,Ie=!!j,O=!!M.aoMap,wn=!!M.lightMap,Jt=!!M.bumpMap,Kt=!!M.normalMap,Lt=!!M.displacementMap,me=!!M.emissiveMap,It=!!M.metalnessMap,R=!!M.roughnessMap,S=M.anisotropy>0,V=M.clearcoat>0,tt=M.dispersion>0,nt=M.iridescence>0,J=M.sheen>0,Ct=M.transmission>0,ft=S&&!!M.anisotropyMap,_t=V&&!!M.clearcoatMap,ee=V&&!!M.clearcoatNormalMap,st=V&&!!M.clearcoatRoughnessMap,vt=nt&&!!M.iridescenceMap,Ut=nt&&!!M.iridescenceThicknessMap,zt=J&&!!M.sheenColorMap,yt=J&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Wt=!!M.specularColorMap,ue=!!M.specularIntensityMap,z=Ct&&!!M.transmissionMap,ht=Ct&&!!M.thicknessMap,$=!!M.gradientMap,et=!!M.alphaMap,mt=M.alphaTest>0,dt=!!M.alphaHash,Vt=!!M.extensions,Ee=Ni;M.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Ee=i.toneMapping);let Ze={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:se,fragmentShader:K,defines:M.defines,customVertexShaderID:at,customFragmentShaderID:Et,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Yt,batchingColor:Yt&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:mr,alphaToCoverage:!!M.alphaToCoverage,map:we,matcap:te,envMap:Ie,envMapMode:Ie&&j.mapping,envMapCubeUVHeight:H,aoMap:O,lightMap:wn,bumpMap:Jt,normalMap:Kt,displacementMap:d&&Lt,emissiveMap:me,normalMapObjectSpace:Kt&&M.normalMapType===lp,normalMapTangentSpace:Kt&&M.normalMapType===If,metalnessMap:It,roughnessMap:R,anisotropy:S,anisotropyMap:ft,clearcoat:V,clearcoatMap:_t,clearcoatNormalMap:ee,clearcoatRoughnessMap:st,dispersion:tt,iridescence:nt,iridescenceMap:vt,iridescenceThicknessMap:Ut,sheen:J,sheenColorMap:zt,sheenRoughnessMap:yt,specularMap:jt,specularColorMap:Wt,specularIntensityMap:ue,transmission:Ct,transmissionMap:z,thicknessMap:ht,gradientMap:$,opaque:M.transparent===!1&&M.blending===Qs&&M.alphaToCoverage===!1,alphaMap:et,alphaTest:mt,alphaHash:dt,combine:M.combine,mapUv:we&&x(M.map.channel),aoMapUv:O&&x(M.aoMap.channel),lightMapUv:wn&&x(M.lightMap.channel),bumpMapUv:Jt&&x(M.bumpMap.channel),normalMapUv:Kt&&x(M.normalMap.channel),displacementMapUv:Lt&&x(M.displacementMap.channel),emissiveMapUv:me&&x(M.emissiveMap.channel),metalnessMapUv:It&&x(M.metalnessMap.channel),roughnessMapUv:R&&x(M.roughnessMap.channel),anisotropyMapUv:ft&&x(M.anisotropyMap.channel),clearcoatMapUv:_t&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:yt&&x(M.sheenRoughnessMap.channel),specularMapUv:jt&&x(M.specularMap.channel),specularColorMapUv:Wt&&x(M.specularColorMap.channel),specularIntensityMapUv:ue&&x(M.specularIntensityMap.channel),transmissionMapUv:z&&x(M.transmissionMap.channel),thicknessMapUv:ht&&x(M.thicknessMap.channel),alphaMapUv:et&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Kt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(we||et),fog:!!D,useFog:M.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Nt,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Bt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:we&&M.map.isVideoTexture===!0&&ne.getTransfer(M.map.colorSpace)===le,decodeVideoTextureEmissive:me&&M.emissiveMap.isVideoTexture===!0&&ne.getTransfer(M.emissiveMap.colorSpace)===le,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ze,flipSided:M.side===tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Vt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&M.extensions.multiDraw===!0||Yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ze.vertexUv1s=l.has(1),Ze.vertexUv2s=l.has(2),Ze.vertexUv3s=l.has(3),l.clear(),Ze}function m(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let E in M.defines)v.push(E),v.push(M.defines[E]);return M.isRawShaderMaterial===!1&&(b(v,M),y(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function b(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function y(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let v=p[M.type],E;if(v){let N=Zn[v];E=kp.clone(N.uniforms)}else E=M.uniforms;return E}function I(M,v){let E;for(let N=0,L=h.length;N<L;N++){let D=h[N];if(D.cacheKey===v){E=D,++E.usedTimes;break}}return E===void 0&&(E=new qx(i,v,M,r),h.push(E)),E}function C(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function P(M){c.remove(M)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:_,acquireProgram:I,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:T}}function Zx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Jx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,p,x,g){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,d,f,p,x,g){let m=o(u,d,f,p,x,g);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,d){e.length>1&&e.sort(u||Jx),n.length>1&&n.sort(d||Qu),s.length>1&&s.sort(d||Qu)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Kx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new tf,i.set(n,[o])):s>=r.length?(o=new tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function jx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Pt};break;case"SpotLight":e={position:new U,direction:new U,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Qx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var t_=0;function e_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function n_(i){let t=new jx,e=Qx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Qt,o=new Qt;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,p=0,x=0,g=0,m=0,b=0,y=0,_=0,I=0,C=0,P=0;l.sort(e_);for(let M=0,v=l.length;M<v;M++){let E=l[M],N=E.color,L=E.intensity,D=E.distance,G=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)h+=N.r*L,u+=N.g*L,d+=N.b*L;else if(E.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(E.sh.coefficients[B],L);P++}else if(E.isDirectionalLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let j=E.shadow,H=e.get(E);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=G,n.directionalShadowMatrix[f]=E.shadow.matrix,b++}n.directional[f]=B,f++}else if(E.isSpotLight){let B=t.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(N).multiplyScalar(L),B.distance=D,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;let j=E.shadow;if(E.map&&(n.spotLightMap[I]=E.map,I++,j.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[x]=j.matrix,E.castShadow){let H=e.get(E);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=G,_++}x++}else if(E.isRectAreaLight){let B=t.get(E);B.color.copy(N).multiplyScalar(L),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[g]=B,g++}else if(E.isPointLight){let B=t.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let j=E.shadow,H=e.get(E);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[p]=H,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=E.shadow.matrix,y++}n.point[p]=B,p++}else if(E.isHemisphereLight){let B=t.get(E);B.skyColor.copy(E.color).multiplyScalar(L),B.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[m]=B,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==f||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==b||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==I||T.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,T.directionalLength=f,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=b,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=I,T.numLightProbes=P,n.version=t_++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,b=l.length;m<b;m++){let y=l[m];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function ef(i){let t=new n_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function i_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new ef(i),t.set(s,[a])):r>=o.length?(a=new ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yr=class extends xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},s_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o_(i,t,e){let n=new $r,s=new gt,r=new gt,o=new Ce,a=new Yr({depthPacking:dh}),c=new Ul,l={},h=e.maxTextureSize,u={[zi]:tn,[tn]:zi,[ze]:ze},d=new dn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:s_,fragmentShader:r_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_f;let m=this.type;this.render=function(C,P,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let M=i.getRenderTarget(),v=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Di),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=m!==li&&this.type===li,D=m===li&&this.type!==li;for(let G=0,B=C.length;G<B;G++){let j=C[G],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ot=H.getFrameExtents();if(s.multiply(ot),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,H.mapSize.y=r.y)),H.map===null||L===!0||D===!0){let xt=this.type!==li?{minFilter:Mn,magFilter:Mn}:{};H.map!==null&&H.map.dispose(),H.map=new Vn(s.x,s.y,xt),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let lt=H.getViewportCount();for(let xt=0;xt<lt;xt++){let Bt=H.getViewport(xt);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),N.viewport(o),H.updateMatrices(j,xt),n=H.getFrustum(),_(P,T,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===li&&b(H,T),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(M,v,E)};function b(C,P){let T=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Vn(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,T,d,x,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,T,f,x,null)}function y(C,P,T,M){let v=null,E=T.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(E!==void 0)v=E;else if(v=T.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let N=v.uuid,L=P.uuid,D=l[N];D===void 0&&(D={},l[N]=D);let G=D[L];G===void 0&&(G=v.clone(),D[L]=G,P.addEventListener("dispose",I)),v=G}if(v.visible=P.visible,v.wireframe=P.wireframe,M===li?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:u[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=i.properties.get(v);N.light=T}return v}function _(C,P,T,M,v){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===li)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,C.matrixWorld);let L=t.update(C),D=C.material;if(Array.isArray(D)){let G=L.groups;for(let B=0,j=G.length;B<j;B++){let H=G[B],ot=D[H.materialIndex];if(ot&&ot.visible){let lt=y(C,ot,M,v);C.onBeforeShadow(i,C,P,T,L,lt,H),i.renderBufferDirect(T,null,L,lt,C,H),C.onAfterShadow(i,C,P,T,L,lt,H)}}}else if(D.visible){let G=y(C,D,M,v);C.onBeforeShadow(i,C,P,T,L,G,null),i.renderBufferDirect(T,null,L,G,C,null),C.onAfterShadow(i,C,P,T,L,G,null)}}let N=C.children;for(let L=0,D=N.length;L<D;L++)_(N[L],P,T,M,v)}function I(C){C.target.removeEventListener("dispose",I);for(let T in l){let M=l[T],v=C.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var a_={[kc]:Oc,[Bc]:Gc,[Vc]:Wc,[ir]:Hc,[Oc]:kc,[Gc]:Bc,[Wc]:Vc,[Hc]:ir};function c_(i,t){function e(){let z=!1,ht=new Ce,$=null,et=new Ce(0,0,0,0);return{setMask:function(mt){$!==mt&&!z&&(i.colorMask(mt,mt,mt,mt),$=mt)},setLocked:function(mt){z=mt},setClear:function(mt,dt,Vt,Ee,Ze){Ze===!0&&(mt*=Ee,dt*=Ee,Vt*=Ee),ht.set(mt,dt,Vt,Ee),et.equals(ht)===!1&&(i.clearColor(mt,dt,Vt,Ee),et.copy(ht))},reset:function(){z=!1,$=null,et.set(-1,0,0,0)}}}function n(){let z=!1,ht=!1,$=null,et=null,mt=null;return{setReversed:function(dt){if(ht!==dt){let Vt=t.get("EXT_clip_control");ht?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let Ee=mt;mt=null,this.setClear(Ee)}ht=dt},getReversed:function(){return ht},setTest:function(dt){dt?ut(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(dt){$!==dt&&!z&&(i.depthMask(dt),$=dt)},setFunc:function(dt){if(ht&&(dt=a_[dt]),et!==dt){switch(dt){case kc:i.depthFunc(i.NEVER);break;case Oc:i.depthFunc(i.ALWAYS);break;case Bc:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Hc:i.depthFunc(i.GEQUAL);break;case Gc:i.depthFunc(i.GREATER);break;case Wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=dt}},setLocked:function(dt){z=dt},setClear:function(dt){mt!==dt&&(ht&&(dt=1-dt),i.clearDepth(dt),mt=dt)},reset:function(){z=!1,$=null,et=null,mt=null,ht=!1}}}function s(){let z=!1,ht=null,$=null,et=null,mt=null,dt=null,Vt=null,Ee=null,Ze=null;return{setTest:function(ce){z||(ce?ut(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(ce){ht!==ce&&!z&&(i.stencilMask(ce),ht=ce)},setFunc:function(ce,Nn,Qn){($!==ce||et!==Nn||mt!==Qn)&&(i.stencilFunc(ce,Nn,Qn),$=ce,et=Nn,mt=Qn)},setOp:function(ce,Nn,Qn){(dt!==ce||Vt!==Nn||Ee!==Qn)&&(i.stencilOp(ce,Nn,Qn),dt=ce,Vt=Nn,Ee=Qn)},setLocked:function(ce){z=ce},setClear:function(ce){Ze!==ce&&(i.clearStencil(ce),Ze=ce)},reset:function(){z=!1,ht=null,$=null,et=null,mt=null,dt=null,Vt=null,Ee=null,Ze=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,b=null,y=null,_=null,I=null,C=null,P=new Pt(0,0,0),T=0,M=!1,v=null,E=null,N=null,L=null,D=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=j>=2);let ot=null,lt={},xt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),se=new Ce().fromArray(xt),K=new Ce().fromArray(Bt);function at(z,ht,$,et){let mt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(z,dt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<$;Vt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(ht+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return dt}let Et={};Et[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),Et[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Et[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(ir),Jt(!1),Kt(iu),ut(i.CULL_FACE),O(Di);function ut(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Nt(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ot(z,ht){return u[z]!==ht?(i.bindFramebuffer(z,ht),u[z]=ht,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ht),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Yt(z,ht){let $=f,et=!1;if(z){$=d.get(ht),$===void 0&&($=[],d.set(ht,$));let mt=z.textures;if($.length!==mt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Vt=mt.length;dt<Vt;dt++)$[dt]=i.COLOR_ATTACHMENT0+dt;$.length=mt.length,et=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,et=!0);et&&i.drawBuffers($)}function we(z){return p!==z?(i.useProgram(z),p=z,!0):!1}let te={[as]:i.FUNC_ADD,[zd]:i.FUNC_SUBTRACT,[Fd]:i.FUNC_REVERSE_SUBTRACT};te[kd]=i.MIN,te[Od]=i.MAX;let Ie={[Bd]:i.ZERO,[Vd]:i.ONE,[Hd]:i.SRC_COLOR,[zc]:i.SRC_ALPHA,[Yd]:i.SRC_ALPHA_SATURATE,[qd]:i.DST_COLOR,[Wd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[Fc]:i.ONE_MINUS_SRC_ALPHA,[$d]:i.ONE_MINUS_DST_COLOR,[Xd]:i.ONE_MINUS_DST_ALPHA,[Zd]:i.CONSTANT_COLOR,[Jd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function O(z,ht,$,et,mt,dt,Vt,Ee,Ze,ce){if(z===Di){x===!0&&(Nt(i.BLEND),x=!1);return}if(x===!1&&(ut(i.BLEND),x=!0),z!==Nd){if(z!==g||ce!==M){if((m!==as||_!==as)&&(i.blendEquation(i.FUNC_ADD),m=as,_=as),ce)switch(z){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case su:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}b=null,y=null,I=null,C=null,P.set(0,0,0),T=0,g=z,M=ce}return}mt=mt||ht,dt=dt||$,Vt=Vt||et,(ht!==m||mt!==_)&&(i.blendEquationSeparate(te[ht],te[mt]),m=ht,_=mt),($!==b||et!==y||dt!==I||Vt!==C)&&(i.blendFuncSeparate(Ie[$],Ie[et],Ie[dt],Ie[Vt]),b=$,y=et,I=dt,C=Vt),(Ee.equals(P)===!1||Ze!==T)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Ze),P.copy(Ee),T=Ze),g=z,M=!1}function wn(z,ht){z.side===ze?Nt(i.CULL_FACE):ut(i.CULL_FACE);let $=z.side===tn;ht&&($=!$),Jt($),z.blending===Qs&&z.transparent===!1?O(Di):O(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let et=z.stencilWrite;a.setTest(et),et&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),me(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function Kt(z){z!==Ud?(ut(i.CULL_FACE),z!==E&&(z===iu?i.cullFace(i.BACK):z===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),E=z}function Lt(z){z!==N&&(B&&i.lineWidth(z),N=z)}function me(z,ht,$){z?(ut(i.POLYGON_OFFSET_FILL),(L!==ht||D!==$)&&(i.polygonOffset(ht,$),L=ht,D=$)):Nt(i.POLYGON_OFFSET_FILL)}function It(z){z?ut(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function R(z){z===void 0&&(z=i.TEXTURE0+G-1),ot!==z&&(i.activeTexture(z),ot=z)}function S(z,ht,$){$===void 0&&(ot===null?$=i.TEXTURE0+G-1:$=ot);let et=lt[$];et===void 0&&(et={type:void 0,texture:void 0},lt[$]=et),(et.type!==z||et.texture!==ht)&&(ot!==$&&(i.activeTexture($),ot=$),i.bindTexture(z,ht||Et[z]),et.type=z,et.texture=ht)}function V(){let z=lt[ot];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function tt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(z){se.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),se.copy(z))}function yt(z){K.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),K.copy(z))}function jt(z,ht){let $=l.get(ht);$===void 0&&($=new WeakMap,l.set(ht,$));let et=$.get(z);et===void 0&&(et=i.getUniformBlockIndex(ht,z.name),$.set(z,et))}function Wt(z,ht){let et=l.get(ht).get(z);c.get(ht)!==et&&(i.uniformBlockBinding(ht,et,z.__bindingPointIndex),c.set(ht,et))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ot=null,lt={},u={},d=new WeakMap,f=[],p=null,x=!1,g=null,m=null,b=null,y=null,_=null,I=null,C=null,P=new Pt(0,0,0),T=0,M=!1,v=null,E=null,N=null,L=null,D=null,se.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Nt,bindFramebuffer:Ot,drawBuffers:Yt,useProgram:we,setBlending:O,setMaterial:wn,setFlipSided:Jt,setCullFace:Kt,setLineWidth:Lt,setPolygonOffset:me,setScissorTest:It,activeTexture:R,bindTexture:S,unbindTexture:V,compressedTexImage2D:tt,compressedTexImage3D:nt,texImage2D:vt,texImage3D:Ut,updateUBOMapping:jt,uniformBlockBinding:Wt,texStorage2D:ee,texStorage3D:st,texSubImage2D:J,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:zt,viewport:yt,reset:ue}}function nf(i,t,e,n){let s=l_(n);switch(e){case wf:return i*t;case Af:return i*t;case Ef:return i*t*2;case pr:return i*t/s.components*s.byteLength;case hh:return i*t/s.components*s.byteLength;case Cf:return i*t*2/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case Tf:return i*t*3/s.components*s.byteLength;case Bn:return i*t*4/s.components*s.byteLength;case fh:return i*t*4/s.components*s.byteLength;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:case Kc:return Math.max(i,16)*Math.max(t,8)/4;case Yc:case Jc:return Math.max(i,8)*Math.max(t,8)/2;case jc:case Qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ra:case ml:case gl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rf:case xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _l:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l_(i){switch(i){case pi:case Mf:return{byteLength:1,components:1};case Xr:case bf:case Ms:return{byteLength:2,components:1};case ch:case lh:return{byteLength:2,components:4};case fs:case ah:case Cn:return{byteLength:4,components:1};case Sf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function h_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,S){return f?new OffscreenCanvas(R,S):ca("canvas")}function x(R,S,V){let tt=1,nt=It(R);if((nt.width>V||nt.height>V)&&(tt=V/Math.max(nt.width,nt.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let J=Math.floor(tt*nt.width),Ct=Math.floor(tt*nt.height);u===void 0&&(u=p(J,Ct));let ft=S?p(J,Ct):u;return ft.width=J,ft.height=Ct,ft.getContext("2d").drawImage(R,0,0,J,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+J+"x"+Ct+")."),ft}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,S,V,tt,nt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let J=S;if(S===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),S===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),S===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){let Ct=nt?Na:ne.getTransfer(tt);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Ct===le?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(R,S){let V;return R?S===null||S===fs||S===ar?V=i.DEPTH24_STENCIL8:S===Cn?V=i.DEPTH32F_STENCIL8:S===Xr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===fs||S===ar?V=i.DEPTH_COMPONENT24:S===Cn?V=i.DEPTH_COMPONENT32F:S===Xr&&(V=i.DEPTH_COMPONENT16),V}function I(R,S){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mn&&R.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function C(R){let S=R.target;S.removeEventListener("dispose",C),T(S),S.isVideoTexture&&h.delete(S)}function P(R){let S=R.target;S.removeEventListener("dispose",P),v(S)}function T(R){let S=n.get(R);if(S.__webglInit===void 0)return;let V=R.source,tt=d.get(V);if(tt){let nt=tt[S.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&M(R),Object.keys(tt).length===0&&d.delete(V)}n.remove(R)}function M(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let V=R.source,tt=d.get(V);delete tt[S.__cacheKey],o.memory.textures--}function v(R){let S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let nt=0;nt<S.__webglFramebuffer[tt].length;nt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][nt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=R.textures;for(let tt=0,nt=V.length;tt<nt;tt++){let J=n.get(V[tt]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(V[tt])}n.remove(R)}let E=0;function N(){E=0}function L(){let R=E;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),E+=1,R}function D(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function G(R,S){let V=n.get(R);if(R.isVideoTexture&&Lt(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(V,R,S);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function B(R,S){let V=n.get(R);if(R.version>0&&V.__version!==R.version){K(V,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function j(R,S){let V=n.get(R);if(R.version>0&&V.__version!==R.version){K(V,R,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function H(R,S){let V=n.get(R);if(R.version>0&&V.__version!==R.version){at(V,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let ot={[or]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[$c]:i.MIRRORED_REPEAT},lt={[Mn]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[ec]:i.LINEAR_MIPMAP_NEAREST,[us]:i.LINEAR_MIPMAP_LINEAR},xt={[hp]:i.NEVER,[gp]:i.ALWAYS,[up]:i.LESS,[Pf]:i.LEQUAL,[fp]:i.EQUAL,[mp]:i.GEQUAL,[dp]:i.GREATER,[pp]:i.NOTEQUAL};function Bt(R,S){if(S.type===Cn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===ec||S.magFilter===To||S.magFilter===us||S.minFilter===yn||S.minFilter===ec||S.minFilter===To||S.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,ot[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,lt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,lt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,xt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Mn||S.minFilter!==To&&S.minFilter!==us||S.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function se(R,S){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",C));let tt=S.source,nt=d.get(tt);nt===void 0&&(nt={},d.set(tt,nt));let J=D(S);if(J!==R.__cacheKey){nt[J]===void 0&&(nt[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),nt[J].usedTimes++;let Ct=nt[R.__cacheKey];Ct!==void 0&&(nt[R.__cacheKey].usedTimes--,Ct.usedTimes===0&&M(S)),R.__cacheKey=J,R.__webglTexture=nt[J].texture}return V}function K(R,S,V){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);let nt=se(R,S),J=S.source;e.bindTexture(tt,R.__webglTexture,i.TEXTURE0+V);let Ct=n.get(J);if(J.version!==Ct.__version||nt===!0){e.activeTexture(i.TEXTURE0+V);let ft=ne.getPrimaries(ne.workingColorSpace),_t=S.colorSpace===Ui?null:ne.getPrimaries(S.colorSpace),ee=S.colorSpace===Ui||ft===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let st=x(S.image,!1,s.maxTextureSize);st=me(S,st);let vt=r.convert(S.format,S.colorSpace),Ut=r.convert(S.type),zt=y(S.internalFormat,vt,Ut,S.colorSpace,S.isVideoTexture);Bt(tt,S);let yt,jt=S.mipmaps,Wt=S.isVideoTexture!==!0,ue=Ct.__version===void 0||nt===!0,z=J.dataReady,ht=I(S,st);if(S.isDepthTexture)zt=_(S.format===cr,S.type),ue&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,zt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,zt,st.width,st.height,0,vt,Ut,null));else if(S.isDataTexture)if(jt.length>0){Wt&&ue&&e.texStorage2D(i.TEXTURE_2D,ht,zt,jt[0].width,jt[0].height);for(let $=0,et=jt.length;$<et;$++)yt=jt[$],Wt?z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,Ut,yt.data):e.texImage2D(i.TEXTURE_2D,$,zt,yt.width,yt.height,0,vt,Ut,yt.data);S.generateMipmaps=!1}else Wt?(ue&&e.texStorage2D(i.TEXTURE_2D,ht,zt,st.width,st.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,vt,Ut,st.data)):e.texImage2D(i.TEXTURE_2D,0,zt,st.width,st.height,0,vt,Ut,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Wt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,zt,jt[0].width,jt[0].height,st.depth);for(let $=0,et=jt.length;$<et;$++)if(yt=jt[$],S.format!==Bn)if(vt!==null)if(Wt){if(z)if(S.layerUpdates.size>0){let mt=nf(yt.width,yt.height,S.format,S.type);for(let dt of S.layerUpdates){let Vt=yt.data.subarray(dt*mt/yt.data.BYTES_PER_ELEMENT,(dt+1)*mt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,dt,yt.width,yt.height,1,vt,Vt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,st.depth,vt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,zt,yt.width,yt.height,st.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,st.depth,vt,Ut,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,zt,yt.width,yt.height,st.depth,0,vt,Ut,yt.data)}else{Wt&&ue&&e.texStorage2D(i.TEXTURE_2D,ht,zt,jt[0].width,jt[0].height);for(let $=0,et=jt.length;$<et;$++)yt=jt[$],S.format!==Bn?vt!==null?Wt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,zt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,vt,Ut,yt.data):e.texImage2D(i.TEXTURE_2D,$,zt,yt.width,yt.height,0,vt,Ut,yt.data)}else if(S.isDataArrayTexture)if(Wt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,zt,st.width,st.height,st.depth),z)if(S.layerUpdates.size>0){let $=nf(st.width,st.height,S.format,S.type);for(let et of S.layerUpdates){let mt=st.data.subarray(et*$/st.data.BYTES_PER_ELEMENT,(et+1)*$/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,st.width,st.height,1,vt,Ut,mt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Ut,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,st.width,st.height,st.depth,0,vt,Ut,st.data);else if(S.isData3DTexture)Wt?(ue&&e.texStorage3D(i.TEXTURE_3D,ht,zt,st.width,st.height,st.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Ut,st.data)):e.texImage3D(i.TEXTURE_3D,0,zt,st.width,st.height,st.depth,0,vt,Ut,st.data);else if(S.isFramebufferTexture){if(ue)if(Wt)e.texStorage2D(i.TEXTURE_2D,ht,zt,st.width,st.height);else{let $=st.width,et=st.height;for(let mt=0;mt<ht;mt++)e.texImage2D(i.TEXTURE_2D,mt,zt,$,et,0,vt,Ut,null),$>>=1,et>>=1}}else if(jt.length>0){if(Wt&&ue){let $=It(jt[0]);e.texStorage2D(i.TEXTURE_2D,ht,zt,$.width,$.height)}for(let $=0,et=jt.length;$<et;$++)yt=jt[$],Wt?z&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,vt,Ut,yt):e.texImage2D(i.TEXTURE_2D,$,zt,vt,Ut,yt);S.generateMipmaps=!1}else if(Wt){if(ue){let $=It(st);e.texStorage2D(i.TEXTURE_2D,ht,zt,$.width,$.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ut,st)}else e.texImage2D(i.TEXTURE_2D,0,zt,vt,Ut,st);g(S)&&m(tt),Ct.__version=J.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function at(R,S,V){if(S.image.length!==6)return;let tt=se(R,S),nt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let J=n.get(nt);if(nt.version!==J.__version||tt===!0){e.activeTexture(i.TEXTURE0+V);let Ct=ne.getPrimaries(ne.workingColorSpace),ft=S.colorSpace===Ui?null:ne.getPrimaries(S.colorSpace),_t=S.colorSpace===Ui||Ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let ee=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,vt=[];for(let et=0;et<6;et++)!ee&&!st?vt[et]=x(S.image[et],!0,s.maxCubemapSize):vt[et]=st?S.image[et].image:S.image[et],vt[et]=me(S,vt[et]);let Ut=vt[0],zt=r.convert(S.format,S.colorSpace),yt=r.convert(S.type),jt=y(S.internalFormat,zt,yt,S.colorSpace),Wt=S.isVideoTexture!==!0,ue=J.__version===void 0||tt===!0,z=nt.dataReady,ht=I(S,Ut);Bt(i.TEXTURE_CUBE_MAP,S);let $;if(ee){Wt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,jt,Ut.width,Ut.height);for(let et=0;et<6;et++){$=vt[et].mipmaps;for(let mt=0;mt<$.length;mt++){let dt=$[mt];S.format!==Bn?zt!==null?Wt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt,0,0,dt.width,dt.height,zt,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt,jt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt,0,0,dt.width,dt.height,zt,yt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt,jt,dt.width,dt.height,0,zt,yt,dt.data)}}}else{if($=S.mipmaps,Wt&&ue){$.length>0&&ht++;let et=It(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ht,jt,et.width,et.height)}for(let et=0;et<6;et++)if(st){Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,vt[et].width,vt[et].height,zt,yt,vt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,vt[et].width,vt[et].height,0,zt,yt,vt[et].data);for(let mt=0;mt<$.length;mt++){let Vt=$[mt].image[et].image;Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt+1,0,0,Vt.width,Vt.height,zt,yt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt+1,jt,Vt.width,Vt.height,0,zt,yt,Vt.data)}}else{Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,zt,yt,vt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,jt,zt,yt,vt[et]);for(let mt=0;mt<$.length;mt++){let dt=$[mt];Wt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt+1,0,0,zt,yt,dt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,mt+1,jt,zt,yt,dt.image[et])}}}g(S)&&m(i.TEXTURE_CUBE_MAP),J.__version=nt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Et(R,S,V,tt,nt,J){let Ct=r.convert(V.format,V.colorSpace),ft=r.convert(V.type),_t=y(V.internalFormat,Ct,ft,V.colorSpace),ee=n.get(S),st=n.get(V);if(st.__renderTarget=S,!ee.__hasExternalTextures){let vt=Math.max(1,S.width>>J),Ut=Math.max(1,S.height>>J);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,J,_t,vt,Ut,S.depth,0,Ct,ft,null):e.texImage2D(nt,J,_t,vt,Ut,0,Ct,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Kt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,nt,st.__webglTexture,0,Jt(S)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,nt,st.__webglTexture,J),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(R,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let tt=S.depthTexture,nt=tt&&tt.isDepthTexture?tt.type:null,J=_(S.stencilBuffer,nt),Ct=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Jt(S);Kt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,J,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,R)}else{let tt=S.textures;for(let nt=0;nt<tt.length;nt++){let J=tt[nt],Ct=r.convert(J.format,J.colorSpace),ft=r.convert(J.type),_t=y(J.internalFormat,Ct,ft,J.colorSpace),ee=Jt(S);V&&Kt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,_t,S.width,S.height):Kt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,_t,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,_t,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let tt=n.get(S.depthTexture);tt.__renderTarget=S,(!tt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),G(S.depthTexture,0);let nt=tt.__webglTexture,J=Jt(S);if(S.depthTexture.format===tr)Kt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(S.depthTexture.format===cr)Kt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ot(R){let S=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let tt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){let nt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",nt)};tt.addEventListener("dispose",nt),S.__depthDisposeCallback=nt}S.__boundDepthTexture=tt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Nt(S.__webglFramebuffer,R)}else if(V){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),ut(S.__webglDepthbuffer[tt],R,!1);else{let nt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,J)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ut(S.__webglDepthbuffer,R,!1);else{let tt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,S,V){let tt=n.get(R);S!==void 0&&Et(tt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ot(R)}function we(R){let S=R.texture,V=n.get(R),tt=n.get(S);R.addEventListener("dispose",P);let nt=R.textures,J=R.isWebGLCubeRenderTarget===!0,Ct=nt.length>1;if(Ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,o.memory.textures++),J){V.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ft]=[];for(let _t=0;_t<S.mipmaps.length;_t++)V.__webglFramebuffer[ft][_t]=i.createFramebuffer()}else V.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)V.__webglFramebuffer[ft]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let ft=0,_t=nt.length;ft<_t;ft++){let ee=n.get(nt[ft]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Kt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ft=0;ft<nt.length;ft++){let _t=nt[ft];V.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ft]);let ee=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),vt=y(_t.internalFormat,ee,st,_t.colorSpace,R.isXRRenderTarget===!0),Ut=Jt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,vt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,V.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,S);for(let ft=0;ft<6;ft++)if(S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)Et(V.__webglFramebuffer[ft][_t],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else Et(V.__webglFramebuffer[ft],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ft=0,_t=nt.length;ft<_t;ft++){let ee=nt[ft],st=n.get(ee);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Bt(i.TEXTURE_2D,ee),Et(V.__webglFramebuffer,R,ee,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),g(ee)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ft=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,tt.__webglTexture),Bt(ft,S),S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)Et(V.__webglFramebuffer[_t],R,S,i.COLOR_ATTACHMENT0,ft,_t);else Et(V.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ft,0);g(S)&&m(ft),e.unbindTexture()}R.depthBuffer&&Ot(R)}function te(R){let S=R.textures;for(let V=0,tt=S.length;V<tt;V++){let nt=S[V];if(g(nt)){let J=b(R),Ct=n.get(nt).__webglTexture;e.bindTexture(J,Ct),m(J),e.unbindTexture()}}}let Ie=[],O=[];function wn(R){if(R.samples>0){if(Kt(R)===!1){let S=R.textures,V=R.width,tt=R.height,nt=i.COLOR_BUFFER_BIT,J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(R),ft=S.length>1;if(ft)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let ee=n.get(S[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,V,tt,0,0,V,tt,nt,i.NEAREST),c===!0&&(Ie.length=0,O.length=0,Ie.push(i.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ie.push(J),O.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[_t]);let ee=n.get(S[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Jt(R){return Math.min(s.maxSamples,R.samples)}function Kt(R){let S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Lt(R){let S=o.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function me(R,S){let V=R.colorSpace,tt=R.format,nt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==mr&&V!==Ui&&(ne.getTransfer(V)===le?(tt!==Bn||nt!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function It(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=B,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=Yt,this.setupRenderTarget=we,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=wn,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Kt}function u_(i,t){function e(n,s=Ui){let r,o=ne.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Sf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.BYTE;if(n===bf)return i.SHORT;if(n===Xr)return i.UNSIGNED_SHORT;if(n===ah)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Ms)return i.HALF_FLOAT;if(n===wf)return i.ALPHA;if(n===Tf)return i.RGB;if(n===Bn)return i.RGBA;if(n===Af)return i.LUMINANCE;if(n===Ef)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===cr)return i.DEPTH_STENCIL;if(n===pr)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===Cf)return i.RG;if(n===uh)return i.RG_INTEGER;if(n===fh)return i.RGBA_INTEGER;if(n===ea||n===na||n===ia||n===sa)if(o===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===Jc||n===Kc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Qc||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Qc)return o===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===cl||n===ll||n===hl||n===ul||n===fl||n===dl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ll)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===ml||n===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return o===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rf||n===xl||n===_l||n===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Dl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ks=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},f_={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ks;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},d_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new fn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new dn({vertexShader:d_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends Fi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=new Nl,g=e.getContextAttributes(),m=null,b=null,y=[],_=[],I=new gt,C=null,P=new Xe;P.viewport=new Ce;let T=new Xe;T.viewport=new Ce;let M=[P,T],v=new Dl,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let at=y[K];return at===void 0&&(at=new Vr,y[K]=at),at.getTargetRaySpace()},this.getControllerGrip=function(K){let at=y[K];return at===void 0&&(at=new Vr,y[K]=at),at.getGripSpace()},this.getHand=function(K){let at=y[K];return at===void 0&&(at=new Vr,y[K]=at),at.getHandSpace()};function L(K){let at=_.indexOf(K.inputSource);if(at===-1)return;let Et=y[at];Et!==void 0&&(Et.update(K.inputSource,K.frame,l||o),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",G);for(let K=0;K<y.length;K++){let at=_[K];at!==null&&(_[K]=null,y[K].disconnect(at))}E=null,N=null,x.reset(),t.setRenderTarget(m),f=null,d=null,u=null,s=null,b=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",D),s.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Vn(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,Et=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?cr:tr,Et=g.stencil?ar:fs);let Nt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Vn(d.textureWidth,d.textureHeight,{format:Bn,type:pi,depthTexture:new xa(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(K){for(let at=0;at<K.removed.length;at++){let Et=K.removed[at],ut=_.indexOf(Et);ut>=0&&(_[ut]=null,y[ut].disconnect(Et))}for(let at=0;at<K.added.length;at++){let Et=K.added[at],ut=_.indexOf(Et);if(ut===-1){for(let Ot=0;Ot<y.length;Ot++)if(Ot>=_.length){_.push(Et),ut=Ot;break}else if(_[Ot]===null){_[Ot]=Et,ut=Ot;break}if(ut===-1)break}let Nt=y[ut];Nt&&Nt.connect(Et)}}let B=new U,j=new U;function H(K,at,Et){B.setFromMatrixPosition(at.matrixWorld),j.setFromMatrixPosition(Et.matrixWorld);let ut=B.distanceTo(j),Nt=at.projectionMatrix.elements,Ot=Et.projectionMatrix.elements,Yt=Nt[14]/(Nt[10]-1),we=Nt[14]/(Nt[10]+1),te=(Nt[9]+1)/Nt[5],Ie=(Nt[9]-1)/Nt[5],O=(Nt[8]-1)/Nt[0],wn=(Ot[8]+1)/Ot[0],Jt=Yt*O,Kt=Yt*wn,Lt=ut/(-O+wn),me=Lt*-O;if(at.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(me),K.translateZ(Lt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Nt[10]===-1)K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{let It=Yt+Lt,R=we+Lt,S=Jt-me,V=Kt+(ut-me),tt=te*we/R*It,nt=Ie*we/R*It;K.projectionMatrix.makePerspective(S,V,tt,nt,It,R),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ot(K,at){at===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(at.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let at=K.near,Et=K.far;x.texture!==null&&(x.depthNear>0&&(at=x.depthNear),x.depthFar>0&&(Et=x.depthFar)),v.near=T.near=P.near=at,v.far=T.far=P.far=Et,(E!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),E=v.near,N=v.far),P.layers.mask=K.layers.mask|2,T.layers.mask=K.layers.mask|4,v.layers.mask=P.layers.mask|T.layers.mask;let ut=K.parent,Nt=v.cameras;ot(v,ut);for(let Ot=0;Ot<Nt.length;Ot++)ot(Nt[Ot],ut);Nt.length===2?H(v,P,T):v.projectionMatrix.copy(P.projectionMatrix),lt(K,v,ut)};function lt(K,at,Et){Et===null?K.matrix.copy(at.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(at.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(at.projectionMatrix),K.projectionMatrixInverse.copy(at.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ml*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let xt=null;function Bt(K,at){if(h=at.getViewerPose(l||o),p=at,h!==null){let Et=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ut=!1;Et.length!==v.cameras.length&&(v.cameras.length=0,ut=!0);for(let Ot=0;Ot<Et.length;Ot++){let Yt=Et[Ot],we=null;if(f!==null)we=f.getViewport(Yt);else{let Ie=u.getViewSubImage(d,Yt);we=Ie.viewport,Ot===0&&(t.setRenderTargetTextures(b,Ie.colorTexture,d.ignoreDepthValues?void 0:Ie.depthStencilTexture),t.setRenderTarget(b))}let te=M[Ot];te===void 0&&(te=new Xe,te.layers.enable(Ot),te.viewport=new Ce,M[Ot]=te),te.matrix.fromArray(Yt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Yt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(we.x,we.y,we.width,we.height),Ot===0&&(v.matrix.copy(te.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ut===!0&&v.cameras.push(te)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Ot=u.getDepthInformation(Et[0]);Ot&&Ot.isValid&&Ot.texture&&x.init(t,Ot,s.renderState)}}for(let Et=0;Et<y.length;Et++){let ut=_[Et],Nt=y[Et];ut!==null&&Nt!==void 0&&Nt.update(ut,at,l||o)}xt&&xt(K,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),p=null}let se=new zf;se.setAnimationLoop(Bt),this.setAnimationLoop=function(K){xt=K},this.dispose=function(){}}},rs=new Rn,m_=new Qt;function g_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nf(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,y,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,_)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?c(g,m,b,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=t.get(m),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,rs.copy(_),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),g.envMapRotation.value.setFromMatrix4(m_.makeRotationFromEuler(rs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,b,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,y){let _=y.program;n.uniformBlockBinding(b,_)}function l(b,y){let _=s[b.id];_===void 0&&(p(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",g));let I=y.program;n.updateUBOMapping(b,I);let C=t.render.frame;r[b.id]!==C&&(d(b),r[b.id]=C)}function h(b){let y=u();b.__bindingPointIndex=y;let _=i.createBuffer(),I=b.__size,C=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let y=s[b.id],_=b.uniforms,I=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,P=_.length;C<P;C++){let T=Array.isArray(_[C])?_[C]:[_[C]];for(let M=0,v=T.length;M<v;M++){let E=T[M];if(f(E,C,M,I)===!0){let N=E.__offset,L=Array.isArray(E.value)?E.value:[E.value],D=0;for(let G=0;G<L.length;G++){let B=L[G],j=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+D,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,D),D+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,y,_,I){let C=b.value,P=y+"_"+_;if(I[P]===void 0)return typeof C=="number"||typeof C=="boolean"?I[P]=C:I[P]=C.clone(),!0;{let T=I[P];if(typeof C=="number"||typeof C=="boolean"){if(T!==C)return I[P]=C,!0}else if(T.equals(C)===!1)return T.copy(C),!0}return!1}function p(b){let y=b.uniforms,_=0,I=16;for(let P=0,T=y.length;P<T;P++){let M=Array.isArray(y[P])?y[P]:[y[P]];for(let v=0,E=M.length;v<E;v++){let N=M[v],L=Array.isArray(N.value)?N.value:[N.value];for(let D=0,G=L.length;D<G;D++){let B=L[D],j=x(B),H=_%I,ot=H%j.boundary,lt=H+ot;_+=ot,lt!==0&&I-lt<j.storage&&(_+=I-lt),N.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=j.storage}}}let C=_%I;return C>0&&(_+=I-C),b.__size=_,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var _a=class{constructor(t={}){let{canvas:e=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=Ni,this.toneMappingExposure=1;let _=this,I=!1,C=0,P=0,T=null,M=-1,v=null,E=new Ce,N=new Ce,L=null,D=new Pt(0),G=0,B=e.width,j=e.height,H=1,ot=null,lt=null,xt=new Ce(0,0,B,j),Bt=new Ce(0,0,B,j),se=!1,K=new $r,at=!1,Et=!1,ut=new Qt,Nt=new Qt,Ot=new U,Yt=new Ce,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function Ie(){return T===null?H:1}let O=n;function wn(w,F){return e.getContext(w,F)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),O===null){let F="webgl2";if(O=wn(F,w),O===null)throw wn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Jt,Kt,Lt,me,It,R,S,V,tt,nt,J,Ct,ft,_t,ee,st,vt,Ut,zt,yt,jt,Wt,ue,z;function ht(){Jt=new Ug(O),Jt.init(),Wt=new u_(O,Jt),Kt=new Eg(O,Jt,t,Wt),Lt=new c_(O,Jt),Kt.reverseDepthBuffer&&d&&Lt.buffers.depth.setReversed(!0),me=new zg(O),It=new Zx,R=new h_(O,Jt,Lt,It,Kt,Wt,me),S=new Rg(_),V=new Lg(_),tt=new Gp(O),ue=new Tg(O,tt),nt=new Dg(O,tt,me,ue),J=new kg(O,nt,tt,me),zt=new Fg(O,Kt,R),st=new Cg(It),Ct=new Yx(_,S,V,Jt,Kt,ue,st),ft=new g_(_,It),_t=new Kx,ee=new i_(Jt),Ut=new wg(_,S,V,Lt,J,f,c),vt=new o_(_,J,Kt),z=new x_(O,me,Kt,Lt),yt=new Ag(O,Jt,me),jt=new Ng(O,Jt,me),me.programs=Ct.programs,_.capabilities=Kt,_.extensions=Jt,_.properties=It,_.renderLists=_t,_.shadowMap=vt,_.state=Lt,_.info=me}ht();let $=new zl(_,O);this.xr=$,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=Jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(B,j,!1))},this.getSize=function(w){return w.set(B,j)},this.setSize=function(w,F,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=w,j=F,e.width=Math.floor(w*H),e.height=Math.floor(F*H),W===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(B*H,j*H).floor()},this.setDrawingBufferSize=function(w,F,W){B=w,j=F,H=W,e.width=Math.floor(w*W),e.height=Math.floor(F*W),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(xt)},this.setViewport=function(w,F,W,X){w.isVector4?xt.set(w.x,w.y,w.z,w.w):xt.set(w,F,W,X),Lt.viewport(E.copy(xt).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Bt)},this.setScissor=function(w,F,W,X){w.isVector4?Bt.set(w.x,w.y,w.z,w.w):Bt.set(w,F,W,X),Lt.scissor(N.copy(Bt).multiplyScalar(H).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(w){Lt.setScissorTest(se=w)},this.setOpaqueSort=function(w){ot=w},this.setTransparentSort=function(w){lt=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,F=!0,W=!0){let X=0;if(w){let k=!1;if(T!==null){let rt=T.texture.format;k=rt===fh||rt===uh||rt===hh}if(k){let rt=T.texture.type,pt=rt===pi||rt===fs||rt===Xr||rt===ar||rt===ch||rt===lh,St=Ut.getClearColor(),wt=Ut.getClearAlpha(),Ft=St.r,Ht=St.g,Tt=St.b;pt?(p[0]=Ft,p[1]=Ht,p[2]=Tt,p[3]=wt,O.clearBufferuiv(O.COLOR,0,p)):(x[0]=Ft,x[1]=Ht,x[2]=Tt,x[3]=wt,O.clearBufferiv(O.COLOR,0,x))}else X|=O.COLOR_BUFFER_BIT}F&&(X|=O.DEPTH_BUFFER_BIT),W&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),_t.dispose(),ee.dispose(),It.dispose(),S.dispose(),V.dispose(),J.dispose(),ue.dispose(),z.dispose(),Ct.dispose(),$.dispose(),$.removeEventListener("sessionstart",Vh),$.removeEventListener("sessionend",Hh),Zi.stop()};function et(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let w=me.autoReset,F=vt.enabled,W=vt.autoUpdate,X=vt.needsUpdate,k=vt.type;ht(),me.autoReset=w,vt.enabled=F,vt.autoUpdate=W,vt.needsUpdate=X,vt.type=k}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Vt(w){let F=w.target;F.removeEventListener("dispose",Vt),Ee(F)}function Ee(w){Ze(w),It.remove(w)}function Ze(w){let F=It.get(w).programs;F!==void 0&&(F.forEach(function(W){Ct.releaseProgram(W)}),w.isShaderMaterial&&Ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,W,X,k,rt){F===null&&(F=we);let pt=k.isMesh&&k.matrixWorld.determinant()<0,St=vd(w,F,W,X,k);Lt.setMaterial(X,pt);let wt=W.index,Ft=1;if(X.wireframe===!0){if(wt=nt.getWireframeAttribute(W),wt===void 0)return;Ft=2}let Ht=W.drawRange,Tt=W.attributes.position,ie=Ht.start*Ft,fe=(Ht.start+Ht.count)*Ft;rt!==null&&(ie=Math.max(ie,rt.start*Ft),fe=Math.min(fe,(rt.start+rt.count)*Ft)),wt!==null?(ie=Math.max(ie,0),fe=Math.min(fe,wt.count)):Tt!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Tt.count));let ge=fe-ie;if(ge<0||ge===1/0)return;ue.setup(k,X,St,W,wt);let ln,oe=yt;if(wt!==null&&(ln=tt.get(wt),oe=jt,oe.setIndex(ln)),k.isMesh)X.wireframe===!0?(Lt.setLineWidth(X.wireframeLinewidth*Ie()),oe.setMode(O.LINES)):oe.setMode(O.TRIANGLES);else if(k.isLine){let Rt=X.linewidth;Rt===void 0&&(Rt=1),Lt.setLineWidth(Rt*Ie()),k.isLineSegments?oe.setMode(O.LINES):k.isLineLoop?oe.setMode(O.LINE_LOOP):oe.setMode(O.LINE_STRIP)}else k.isPoints?oe.setMode(O.POINTS):k.isSprite&&oe.setMode(O.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)oe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Jt.get("WEBGL_multi_draw"))oe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Rt=k._multiDrawStarts,ti=k._multiDrawCounts,ae=k._multiDrawCount,zn=wt?tt.get(wt).bytesPerElement:1,Rs=It.get(X).currentProgram.getUniforms();for(let xn=0;xn<ae;xn++)Rs.setValue(O,"_gl_DrawID",xn),oe.render(Rt[xn]/zn,ti[xn])}else if(k.isInstancedMesh)oe.renderInstances(ie,ge,k.count);else if(W.isInstancedBufferGeometry){let Rt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ti=Math.min(W.instanceCount,Rt);oe.renderInstances(ie,ge,ti)}else oe.render(ie,ge)};function ce(w,F,W){w.transparent===!0&&w.side===ze&&w.forceSinglePass===!1?(w.side=tn,w.needsUpdate=!0,yo(w,F,W),w.side=zi,w.needsUpdate=!0,yo(w,F,W),w.side=ze):yo(w,F,W)}this.compile=function(w,F,W=null){W===null&&(W=w),m=ee.get(W),m.init(F),y.push(m),W.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),w!==W&&w.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights();let X=new Set;return w.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let rt=k.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let St=rt[pt];ce(St,W,k),X.add(St)}else ce(rt,W,k),X.add(rt)}),y.pop(),m=null,X},this.compileAsync=function(w,F,W=null){let X=this.compile(w,F,W);return new Promise(k=>{function rt(){if(X.forEach(function(pt){It.get(pt).currentProgram.isReady()&&X.delete(pt)}),X.size===0){k(w);return}setTimeout(rt,10)}Jt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Nn=null;function Qn(w){Nn&&Nn(w)}function Vh(){Zi.stop()}function Hh(){Zi.start()}let Zi=new zf;Zi.setAnimationLoop(Qn),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(w){Nn=w,$.setAnimationLoop(w),w===null?Zi.stop():Zi.start()},$.addEventListener("sessionstart",Vh),$.addEventListener("sessionend",Hh),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(F),F=$.getCamera()),w.isScene===!0&&w.onBeforeRender(_,w,F,T),m=ee.get(w,y.length),m.init(F),y.push(m),Nt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(Nt),Et=this.localClippingEnabled,at=st.init(this.clippingPlanes,Et),g=_t.get(w,b.length),g.init(),b.push(g),$.enabled===!0&&$.isPresenting===!0){let rt=_.xr.getDepthSensingMesh();rt!==null&&Qa(rt,F,-1/0,_.sortObjects)}Qa(w,F,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(ot,lt),te=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,te&&Ut.addToRenderList(g,w),this.info.render.frame++,at===!0&&st.beginShadows();let W=m.state.shadowsArray;vt.render(W,w,F),at===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,k=g.transmissive;if(m.setupLights(),F.isArrayCamera){let rt=F.cameras;if(k.length>0)for(let pt=0,St=rt.length;pt<St;pt++){let wt=rt[pt];Wh(X,k,w,wt)}te&&Ut.render(w);for(let pt=0,St=rt.length;pt<St;pt++){let wt=rt[pt];Gh(g,w,wt,wt.viewport)}}else k.length>0&&Wh(X,k,w,F),te&&Ut.render(w),Gh(g,w,F);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(_,w,F),ue.resetDefaultState(),M=-1,v=null,y.pop(),y.length>0?(m=y[y.length-1],at===!0&&st.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Qa(w,F,W,X){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)W=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||K.intersectsSprite(w)){X&&Yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Nt);let pt=J.update(w),St=w.material;St.visible&&g.push(w,pt,St,W,Yt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||K.intersectsObject(w))){let pt=J.update(w),St=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Yt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Yt.copy(pt.boundingSphere.center)),Yt.applyMatrix4(w.matrixWorld).applyMatrix4(Nt)),Array.isArray(St)){let wt=pt.groups;for(let Ft=0,Ht=wt.length;Ft<Ht;Ft++){let Tt=wt[Ft],ie=St[Tt.materialIndex];ie&&ie.visible&&g.push(w,pt,ie,W,Yt.z,Tt)}}else St.visible&&g.push(w,pt,St,W,Yt.z,null)}}let rt=w.children;for(let pt=0,St=rt.length;pt<St;pt++)Qa(rt[pt],F,W,X)}function Gh(w,F,W,X){let k=w.opaque,rt=w.transmissive,pt=w.transparent;m.setupLightsView(W),at===!0&&st.setGlobalState(_.clippingPlanes,W),X&&Lt.viewport(E.copy(X)),k.length>0&&vo(k,F,W),rt.length>0&&vo(rt,F,W),pt.length>0&&vo(pt,F,W),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Wh(w,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new Vn(1,1,{generateMipmaps:!0,type:Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float")?Ms:pi,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let rt=m.state.transmissionRenderTarget[X.id],pt=X.viewport||E;rt.setSize(pt.z,pt.w);let St=_.getRenderTarget();_.setRenderTarget(rt),_.getClearColor(D),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),te&&Ut.render(W);let wt=_.toneMapping;_.toneMapping=Ni;let Ft=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),at===!0&&st.setGlobalState(_.clippingPlanes,X),vo(w,W,X),R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Tt=0,ie=F.length;Tt<ie;Tt++){let fe=F[Tt],ge=fe.object,ln=fe.geometry,oe=fe.material,Rt=fe.group;if(oe.side===ze&&ge.layers.test(X.layers)){let ti=oe.side;oe.side=tn,oe.needsUpdate=!0,Xh(ge,W,X,ln,oe,Rt),oe.side=ti,oe.needsUpdate=!0,Ht=!0}}Ht===!0&&(R.updateMultisampleRenderTarget(rt),R.updateRenderTargetMipmap(rt))}_.setRenderTarget(St),_.setClearColor(D,G),Ft!==void 0&&(X.viewport=Ft),_.toneMapping=wt}function vo(w,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let k=0,rt=w.length;k<rt;k++){let pt=w[k],St=pt.object,wt=pt.geometry,Ft=X===null?pt.material:X,Ht=pt.group;St.layers.test(W.layers)&&Xh(St,F,W,wt,Ft,Ht)}}function Xh(w,F,W,X,k,rt){w.onBeforeRender(_,F,W,X,k,rt),w.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(_,F,W,X,w,rt),k.transparent===!0&&k.side===ze&&k.forceSinglePass===!1?(k.side=tn,k.needsUpdate=!0,_.renderBufferDirect(W,F,X,k,w,rt),k.side=zi,k.needsUpdate=!0,_.renderBufferDirect(W,F,X,k,w,rt),k.side=ze):_.renderBufferDirect(W,F,X,k,w,rt),w.onAfterRender(_,F,W,X,k,rt)}function yo(w,F,W){F.isScene!==!0&&(F=we);let X=It.get(w),k=m.state.lights,rt=m.state.shadowsArray,pt=k.state.version,St=Ct.getParameters(w,k.state,rt,F,W),wt=Ct.getProgramCacheKey(St),Ft=X.programs;X.environment=w.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(w.isMeshStandardMaterial?V:S).get(w.envMap||X.environment),X.envMapRotation=X.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Ft===void 0&&(w.addEventListener("dispose",Vt),Ft=new Map,X.programs=Ft);let Ht=Ft.get(wt);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===pt)return $h(w,St),Ht}else St.uniforms=Ct.getUniforms(w),w.onBeforeCompile(St,_),Ht=Ct.acquireProgram(St,wt),Ft.set(wt,Ht),X.uniforms=St.uniforms;let Tt=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=st.uniform),$h(w,St),X.needsLights=Md(w),X.lightsStateVersion=pt,X.needsLights&&(Tt.ambientLightColor.value=k.state.ambient,Tt.lightProbe.value=k.state.probe,Tt.directionalLights.value=k.state.directional,Tt.directionalLightShadows.value=k.state.directionalShadow,Tt.spotLights.value=k.state.spot,Tt.spotLightShadows.value=k.state.spotShadow,Tt.rectAreaLights.value=k.state.rectArea,Tt.ltc_1.value=k.state.rectAreaLTC1,Tt.ltc_2.value=k.state.rectAreaLTC2,Tt.pointLights.value=k.state.point,Tt.pointLightShadows.value=k.state.pointShadow,Tt.hemisphereLights.value=k.state.hemi,Tt.directionalShadowMap.value=k.state.directionalShadowMap,Tt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Tt.spotShadowMap.value=k.state.spotShadowMap,Tt.spotLightMatrix.value=k.state.spotLightMatrix,Tt.spotLightMap.value=k.state.spotLightMap,Tt.pointShadowMap.value=k.state.pointShadowMap,Tt.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function qh(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=nr.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function $h(w,F){let W=It.get(w);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function vd(w,F,W,X,k){F.isScene!==!0&&(F=we),R.resetTextureUnits();let rt=F.fog,pt=X.isMeshStandardMaterial?F.environment:null,St=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:mr,wt=(X.isMeshStandardMaterial?V:S).get(X.envMap||pt),Ft=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Tt=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,fe=!!W.morphAttributes.color,ge=Ni;X.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ge=_.toneMapping);let ln=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,oe=ln!==void 0?ln.length:0,Rt=It.get(X),ti=m.state.lights;if(at===!0&&(Et===!0||w!==v)){let Tn=w===v&&X.id===M;st.setState(X,w,Tn)}let ae=!1;X.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==ti.state.version||Rt.outputColorSpace!==St||k.isBatchedMesh&&Rt.batching===!1||!k.isBatchedMesh&&Rt.batching===!0||k.isBatchedMesh&&Rt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Rt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Rt.instancing===!1||!k.isInstancedMesh&&Rt.instancing===!0||k.isSkinnedMesh&&Rt.skinning===!1||!k.isSkinnedMesh&&Rt.skinning===!0||k.isInstancedMesh&&Rt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Rt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Rt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Rt.instancingMorph===!1&&k.morphTexture!==null||Rt.envMap!==wt||X.fog===!0&&Rt.fog!==rt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==st.numPlanes||Rt.numIntersection!==st.numIntersection)||Rt.vertexAlphas!==Ft||Rt.vertexTangents!==Ht||Rt.morphTargets!==Tt||Rt.morphNormals!==ie||Rt.morphColors!==fe||Rt.toneMapping!==ge||Rt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Rt.__version=X.version);let zn=Rt.currentProgram;ae===!0&&(zn=yo(X,F,k));let Rs=!1,xn=!1,wr=!1,xe=zn.getUniforms(),qn=Rt.uniforms;if(Lt.useProgram(zn.program)&&(Rs=!0,xn=!0,wr=!0),X.id!==M&&(M=X.id,xn=!0),Rs||v!==w){Lt.buffers.depth.getReversed()?(ut.copy(w.projectionMatrix),yp(ut),Mp(ut),xe.setValue(O,"projectionMatrix",ut)):xe.setValue(O,"projectionMatrix",w.projectionMatrix),xe.setValue(O,"viewMatrix",w.matrixWorldInverse);let bi=xe.map.cameraPosition;bi!==void 0&&bi.setValue(O,Ot.setFromMatrixPosition(w.matrixWorld)),Kt.logarithmicDepthBuffer&&xe.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,xn=!0,wr=!0)}if(k.isSkinnedMesh){xe.setOptional(O,k,"bindMatrix"),xe.setOptional(O,k,"bindMatrixInverse");let Tn=k.skeleton;Tn&&(Tn.boneTexture===null&&Tn.computeBoneTexture(),xe.setValue(O,"boneTexture",Tn.boneTexture,R))}k.isBatchedMesh&&(xe.setOptional(O,k,"batchingTexture"),xe.setValue(O,"batchingTexture",k._matricesTexture,R),xe.setOptional(O,k,"batchingIdTexture"),xe.setValue(O,"batchingIdTexture",k._indirectTexture,R),xe.setOptional(O,k,"batchingColorTexture"),k._colorsTexture!==null&&xe.setValue(O,"batchingColorTexture",k._colorsTexture,R));let Tr=W.morphAttributes;if((Tr.position!==void 0||Tr.normal!==void 0||Tr.color!==void 0)&&zt.update(k,W,zn),(xn||Rt.receiveShadow!==k.receiveShadow)&&(Rt.receiveShadow=k.receiveShadow,xe.setValue(O,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(qn.envMap.value=wt,qn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(qn.envMapIntensity.value=F.environmentIntensity),xn&&(xe.setValue(O,"toneMappingExposure",_.toneMappingExposure),Rt.needsLights&&yd(qn,wr),rt&&X.fog===!0&&ft.refreshFogUniforms(qn,rt),ft.refreshMaterialUniforms(qn,X,H,j,m.state.transmissionRenderTarget[w.id]),nr.upload(O,qh(Rt),qn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(nr.upload(O,qh(Rt),qn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(O,"center",k.center),xe.setValue(O,"modelViewMatrix",k.modelViewMatrix),xe.setValue(O,"normalMatrix",k.normalMatrix),xe.setValue(O,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Tn=X.uniformsGroups;for(let bi=0,Si=Tn.length;bi<Si;bi++){let Yh=Tn[bi];z.update(Yh,zn),z.bind(Yh,zn)}}return zn}function yd(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function Md(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,F,W){It.get(w.texture).__webglTexture=F,It.get(w.depthTexture).__webglTexture=W;let X=It.get(w);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Jt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){let W=It.get(w);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,W=0){T=w,C=F,P=W;let X=!0,k=null,rt=!1,pt=!1;if(w){let wt=It.get(w);if(wt.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(wt.__webglFramebuffer===void 0)R.setupRenderTarget(w);else if(wt.__hasExternalTextures)R.rebindTextures(w,It.get(w.texture).__webglTexture,It.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Tt=w.depthTexture;if(wt.__boundDepthTexture!==Tt){if(Tt!==null&&It.has(Tt)&&(w.width!==Tt.image.width||w.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(w)}}let Ft=w.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(pt=!0);let Ht=It.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[F])?k=Ht[F][W]:k=Ht[F],rt=!0):w.samples>0&&R.useMultisampledRTT(w)===!1?k=It.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?k=Ht[W]:k=Ht,E.copy(w.viewport),N.copy(w.scissor),L=w.scissorTest}else E.copy(xt).multiplyScalar(H).floor(),N.copy(Bt).multiplyScalar(H).floor(),L=se;if(Lt.bindFramebuffer(O.FRAMEBUFFER,k)&&X&&Lt.drawBuffers(w,k),Lt.viewport(E),Lt.scissor(N),Lt.setScissorTest(L),rt){let wt=It.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,wt.__webglTexture,W)}else if(pt){let wt=It.get(w.texture),Ft=F||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,wt.__webglTexture,W||0,Ft)}M=-1},this.readRenderTargetPixels=function(w,F,W,X,k,rt,pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){Lt.bindFramebuffer(O.FRAMEBUFFER,St);try{let wt=w.texture,Ft=wt.format,Ht=wt.type;if(!Kt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-X&&W>=0&&W<=w.height-k&&O.readPixels(F,W,X,k,Wt.convert(Ft),Wt.convert(Ht),rt)}finally{let wt=T!==null?It.get(T).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,F,W,X,k,rt,pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=It.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){let wt=w.texture,Ft=wt.format,Ht=wt.type;if(!Kt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-X&&W>=0&&W<=w.height-k){Lt.bindFramebuffer(O.FRAMEBUFFER,St);let Tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.bufferData(O.PIXEL_PACK_BUFFER,rt.byteLength,O.STREAM_READ),O.readPixels(F,W,X,k,Wt.convert(Ft),Wt.convert(Ht),0);let ie=T!==null?It.get(T).__webglFramebuffer:null;Lt.bindFramebuffer(O.FRAMEBUFFER,ie);let fe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await vp(O,fe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,rt),O.deleteBuffer(Tt),O.deleteSync(fe),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,W=0){w.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);let X=Math.pow(2,-W),k=Math.floor(w.image.width*X),rt=Math.floor(w.image.height*X),pt=F!==null?F.x:0,St=F!==null?F.y:0;R.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,W,0,0,pt,St,k,rt),Lt.unbindTexture()},this.copyTextureToTexture=function(w,F,W=null,X=null,k=0){w.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,w=arguments[1],F=arguments[2],k=arguments[3]||0,W=null);let rt,pt,St,wt,Ft,Ht,Tt,ie,fe,ge=w.isCompressedTexture?w.mipmaps[k]:w.image;W!==null?(rt=W.max.x-W.min.x,pt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,wt=W.min.x,Ft=W.min.y,Ht=W.isBox3?W.min.z:0):(rt=ge.width,pt=ge.height,St=ge.depth||1,wt=0,Ft=0,Ht=0),X!==null?(Tt=X.x,ie=X.y,fe=X.z):(Tt=0,ie=0,fe=0);let ln=Wt.convert(F.format),oe=Wt.convert(F.type),Rt;F.isData3DTexture?(R.setTexture3D(F,0),Rt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Rt=O.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Rt=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let ti=O.getParameter(O.UNPACK_ROW_LENGTH),ae=O.getParameter(O.UNPACK_IMAGE_HEIGHT),zn=O.getParameter(O.UNPACK_SKIP_PIXELS),Rs=O.getParameter(O.UNPACK_SKIP_ROWS),xn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ge.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ge.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,wt),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ft),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ht);let wr=w.isDataArrayTexture||w.isData3DTexture,xe=F.isDataArrayTexture||F.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let qn=It.get(w),Tr=It.get(F),Tn=It.get(qn.__renderTarget),bi=It.get(Tr.__renderTarget);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Si=0;Si<St;Si++)wr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(w).__webglTexture,k,Ht+Si),w.isDepthTexture?(xe&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,It.get(F).__webglTexture,k,fe+Si),O.blitFramebuffer(wt,Ft,rt,pt,Tt,ie,rt,pt,O.DEPTH_BUFFER_BIT,O.NEAREST)):xe?O.copyTexSubImage3D(Rt,k,Tt,ie,fe+Si,wt,Ft,rt,pt):O.copyTexSubImage2D(Rt,k,Tt,ie,fe+Si,wt,Ft,rt,pt);Lt.bindFramebuffer(O.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else xe?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Rt,k,Tt,ie,fe,rt,pt,St,ln,oe,ge.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Rt,k,Tt,ie,fe,rt,pt,St,ln,ge.data):O.texSubImage3D(Rt,k,Tt,ie,fe,rt,pt,St,ln,oe,ge):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,k,Tt,ie,rt,pt,ln,oe,ge.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,k,Tt,ie,ge.width,ge.height,ln,ge.data):O.texSubImage2D(O.TEXTURE_2D,k,Tt,ie,rt,pt,ln,oe,ge);O.pixelStorei(O.UNPACK_ROW_LENGTH,ti),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ae),O.pixelStorei(O.UNPACK_SKIP_PIXELS,zn),O.pixelStorei(O.UNPACK_SKIP_ROWS,Rs),O.pixelStorei(O.UNPACK_SKIP_IMAGES,xn),k===0&&F.generateMipmaps&&O.generateMipmap(Rt),Lt.unbindTexture()},this.copyTextureToTexture3D=function(w,F,W=null,X=null,k=0){return w.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,w=arguments[2],F=arguments[3],k=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,F,W,X,k)},this.initRenderTarget=function(w){It.get(w).__webglFramebuffer===void 0&&R.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?R.setTextureCube(w,0):w.isData3DTexture?R.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?R.setTexture2DArray(w,0):R.setTexture2D(w,0),Lt.unbindTexture()},this.resetState=function(){C=0,P=0,T=null,Lt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var va=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Pt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ds=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ps=class extends fn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Mn,h=Mn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ms=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Zs=new Qt,sf=new Qt,qo=[],rf=new mi,__=new Qt,zr=new Me,Fr=new gi,ya=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,__)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),rf.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Fr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),t.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),sf.multiplyMatrices(n,Zs),zr.matrixWorld=sf,zr.raycast(t,qo);for(let o=0,a=qo.length;o<a;o++){let c=qo[o];c.instanceId=r,c.object=this,e.push(c)}qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(s*this.count),s,this.count,pr,Cn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Zr=class extends xi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ma=new U,ba=new U,of=new Qt,kr=new qr,$o=new gi,Pc=new U,af=new U,Fl=class extends qe{constructor(t=new _e,e=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ma.fromBufferAttribute(e,s-1),ba.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(ba);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;of.copy(s).invert(),kr.copy(t.ray).applyMatrix4(of);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),b=h.getX(x+1),y=Yo(this,t,kr,c,m,b);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Yo(this,t,kr,c,x,g);m&&e.push(m)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,g=p-1;x<g;x+=l){let m=Yo(this,t,kr,c,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Yo(this,t,kr,c,p-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(Ma.fromBufferAttribute(o,s),ba.fromBufferAttribute(o,r),e.distanceSqToSegment(Ma,ba,Pc,af)>n)return;Pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:af.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var cf=new U,lf=new U,Sa=class extends Fl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cf.fromBufferAttribute(e,s),lf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cf.distanceTo(lf);t.setAttribute("lineDistance",new qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var kl=class extends xi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hf=new Qt,Ol=new qr,Zo=new gi,Jo=new U,wa=class extends qe{constructor(t=new _e,e=new kl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Zo.radius+=r,t.ray.intersectsSphere(Zo)===!1)return;hf.copy(s).invert(),Ol.copy(t.ray).applyMatrix4(hf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let p=d,x=f;p<x;p++){let g=l.getX(p);Jo.fromBufferAttribute(u,g),uf(Jo,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let p=d,x=f;p<x;p++)Jo.fromBufferAttribute(u,p),uf(Jo,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function uf(i,t,e,n,s,r,o){let a=Ol.distanceSqToPoint(i);if(a<e){let c=new U;Ol.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gs=class extends fn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new gt:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new U,s=[],r=[],o=[],a=new U,c=new Qt;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ve(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ve(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ko=new U,Lc=new mh,Uc=new mh,Dc=new mh,ur=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Ko.subVectors(s[0],s[1]).add(s[0]),l=Ko);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ko.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ko),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Lc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,g),Uc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,g),Dc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Uc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Dc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Lc.calc(c),Uc.calc(c),Dc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ff(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function v_(i,t){let e=1-i;return e*e*t}function y_(i,t){return 2*(1-i)*i*t}function M_(i,t){return i*i*t}function Hr(i,t,e,n){return v_(i,t)+y_(i,e)+M_(i,n)}function b_(i,t){let e=1-i;return e*e*e*t}function S_(i,t){let e=1-i;return 3*e*e*i*t}function w_(i,t){return 3*(1-i)*i*i*t}function T_(i,t){return i*i*i*t}function Gr(i,t,e,n,s){return b_(i,t)+S_(i,e)+w_(i,n)+T_(i,s)}var Ta=class extends In{constructor(t=new gt,e=new gt,n=new gt,s=new gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends In{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Gr(t,s.x,r.x,o.x,a.x),Gr(t,s.y,r.y,o.y,a.y),Gr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends In{constructor(t=new gt,e=new gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends In{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends In{constructor(t=new gt,e=new gt,n=new gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new gt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bi=class extends In{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,s.x,r.x,o.x),Hr(t,s.y,r.y,o.y),Hr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ca=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new gt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ff(a,c.x,l.x,h.x,u.x),ff(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new gt().fromArray(s))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:ur,CubicBezierCurve:Ta,CubicBezierCurve3:Vl,EllipseCurve:Jr,LineCurve:Aa,LineCurve3:Hl,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:Bi,SplineCurve:Ca}),Wl=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Gl[s.type]().fromJSON(s))}return this}},Kr=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ea(this.currentPoint.clone(),new gt(t,e),new gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ta(this.currentPoint.clone(),new gt(t,e),new gt(n,s),new gt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ca(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Jr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jr=class i extends _e{constructor(t=[new gt(0,-.5),new gt(.5,0),new gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ve(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new U,d=new gt,f=new U,p=new U,x=new U,g=0,m=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(x.x,x.y,x.z);break;default:g=t[b+1].x-t[b].x,m=t[b+1].y-t[b].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=e;b++){let y=n+b*h*s,_=Math.sin(y),I=Math.cos(y);for(let C=0;C<=t.length-1;C++){u.x=t[C].x*_,u.y=t[C].y,u.z=t[C].x*I,o.push(u.x,u.y,u.z),d.x=b/e,d.y=C/(t.length-1),a.push(d.x,d.y);let P=c[3*C+0]*_,T=c[3*C+1],M=c[3*C+0]*I;l.push(P,T,M)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){let _=y+b*t.length,I=_,C=_+t.length,P=_+t.length+1,T=_+1;r.push(I,C,T),r.push(P,T,C)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Qr=class i extends jr{constructor(t=1,e=1,n=4,s=8){let r=new Kr;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ra=class i extends _e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new U,h=new gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},xs=class i extends _e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=n/2,m=0;b(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function b(){let _=new U,I=new U,C=0,P=(e-t)/n;for(let T=0;T<=r;T++){let M=[],v=T/r,E=v*(e-t)+t;for(let N=0;N<=s;N++){let L=N/s,D=L*c+a,G=Math.sin(D),B=Math.cos(D);I.x=E*G,I.y=-v*n+g,I.z=E*B,u.push(I.x,I.y,I.z),_.set(G,P,B).normalize(),d.push(_.x,_.y,_.z),f.push(L,1-v),M.push(p++)}x.push(M)}for(let T=0;T<s;T++)for(let M=0;M<r;M++){let v=x[M][T],E=x[M+1][T],N=x[M+1][T+1],L=x[M][T+1];(t>0||M!==0)&&(h.push(v,E,L),C+=3),(e>0||M!==r-1)&&(h.push(E,N,L),C+=3)}l.addGroup(m,C,0),m+=C}function y(_){let I=p,C=new gt,P=new U,T=0,M=_===!0?t:e,v=_===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*v,0),d.push(0,v,0),f.push(.5,.5),p++;let E=p;for(let N=0;N<=s;N++){let D=N/s*c+a,G=Math.cos(D),B=Math.sin(D);P.x=M*B,P.y=g*v,P.z=M*G,u.push(P.x,P.y,P.z),d.push(0,v,0),C.x=G*.5+.5,C.y=B*.5*v+.5,f.push(C.x,C.y),p++}for(let N=0;N<s;N++){let L=I+N,D=E+N;_===!0?h.push(D,D+1,L):h.push(D+1,D,L),T+=3}l.addGroup(m,T,_===!0?1:2),m+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$e=class i extends xs{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var to=class extends Kr{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Kr().fromJSON(s))}return this}},A_={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vf(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,u,d,f;if(n&&(r=P_(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let p=e;p<s;p+=e)u=i[p],d=i[p+1],u<a&&(a=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return eo(r,o,e,a,c,f,0),o}};function Vf(i,t,e,n,s){let r,o;if(s===H_(i,t,e,n)>0)for(r=t;r<e;r+=n)o=df(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=df(r,i[r],i[r+1],o);return o&&ka(o,o.next)&&(io(o),o=o.next),o}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ka(e,e.next)||Te(e.prev,e,e.next)===0)){if(io(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function eo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&z_(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?C_(i,n,s,r):E_(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),io(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=R_(_s(i),t,e),eo(i,t,e,n,s,r,2)):o===2&&I_(i,t,e,n,s,r):eo(_s(i),t,e,n,s,r,1);break}}}function E_(i){let t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l,p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&js(s,a,r,c,o,l,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function C_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,p=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,m=Xl(f,p,t,e,n),b=Xl(x,g,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=m&&_&&_.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&js(a,h,c,u,l,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&js(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&js(a,h,c,u,l,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=b;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&js(a,h,c,u,l,d,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function R_(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ka(s,r)&&Hf(s,n,n.next,r)&&no(s,r)&&no(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),io(n),io(n.next),n=i=r),n=n.next}while(n!==i);return _s(n)}function I_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&O_(o,a)){let c=Gf(o,a);o=_s(o,o.next),c=_s(c,c.next),eo(o,t,e,n,s,r,0),eo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function P_(i,t,e,n){let s=[],r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=Vf(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(k_(l));for(s.sort(L_),r=0;r<s.length;r++)e=U_(s[r],e);return e}function L_(i,t){return i.x-t.x}function U_(i,t){let e=D_(i,t);if(!e)return t;let n=Gf(e,i);return _s(n,n.next),_s(e,e.next)}function D_(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&js(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),no(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&N_(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function N_(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function z_(i,t,e,n){let s=i;do s.z===0&&(s.z=Xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,F_(s)}function F_(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function k_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function js(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function O_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!B_(i,t)&&(no(i,t)&&no(t,i)&&V_(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||ka(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ka(i,t){return i.x===t.x&&i.y===t.y}function Hf(i,t,e,n){let s=Qo(Te(i,t,e)),r=Qo(Te(i,t,n)),o=Qo(Te(e,n,i)),a=Qo(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&jo(i,e,t)||r===0&&jo(i,n,t)||o===0&&jo(e,i,n)||a===0&&jo(e,t,n))}function jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Qo(i){return i>0?1:i<0?-1:0}function B_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function no(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function V_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Gf(i,t){let e=new ql(i.i,i.x,i.y),n=new ql(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function df(i,t,e,n){let s=new ql(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function io(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ql(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function H_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Wr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];pf(t),mf(n,t);let o=t.length;e.forEach(pf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,mf(n,e[c]);let a=A_.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function pf(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function mf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var so=class i extends _e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new U,p=new gt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let b=m+g,y=b,_=b+n+1,I=b+n+2,C=b+1;a.push(y,_,C),a.push(_,I,C)}}this.setIndex(a),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(l,3)),this.setAttribute("uv",new qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ia=class i extends _e{constructor(t=new to([new gt(0,.5),new gt(-.5,-.5),new gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new qt(s,3)),this.setAttribute("normal",new qt(r,3)),this.setAttribute("uv",new qt(o,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,p=d.holes;Wr.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let b=p[g];Wr.isClockWise(b)===!0&&(p[g]=b.reverse())}let x=Wr.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let b=p[g];f=f.concat(b)}for(let g=0,m=f.length;g<m;g++){let b=f[g];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let g=0,m=x.length;g<m;g++){let b=x[g],y=b[0]+u,_=b[1]+u,I=b[2]+u;n.push(y,_,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return G_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function G_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Vi=class i extends _e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new U,d=new U,f=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let b=[],y=m/n,_=0;m===0&&o===0?_=.5/e:m===n&&c===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let C=I/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+y*a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(C+_,1-y),b.push(l++)}h.push(b)}for(let m=0;m<n;m++)for(let b=0;b<e;b++){let y=h[m][b+1],_=h[m][b],I=h[m+1][b],C=h[m+1][b+1];(m!==0||o>0)&&f.push(y,_,C),(m!==n-1||c<Math.PI)&&f.push(_,I,C)}this.setIndex(f),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hi=class i extends _e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let p=0;p<=s;p++){let x=p/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let p=1;p<=s;p++){let x=(s+1)*f+p-1,g=(s+1)*(f-1)+p-1,m=(s+1)*(f-1)+p,b=(s+1)*f+p;o.push(x,g,b),o.push(g,m,b)}this.setIndex(o),this.setAttribute("position",new qt(a,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Gi=class i extends _e{constructor(t=new Bi(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,c=new U,l=new gt,h=new U,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(f,2));function x(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),b(),m()}function g(y){h=t.getPointAt(y/e,h);let _=o.normals[y],I=o.binormals[y];for(let C=0;C<=s;C++){let P=C/s*Math.PI*2,T=Math.sin(P),M=-Math.cos(P);c.x=M*_.x+T*I.x,c.y=M*_.y+T*I.y,c.z=M*_.z+T*I.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let I=(s+1)*(y-1)+(_-1),C=(s+1)*y+(_-1),P=(s+1)*y+_,T=(s+1)*(y-1)+_;p.push(I,C,T),p.push(C,P,T)}}function b(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var sn=class extends xi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ta(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function W_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var fr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},$l=class extends fr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:au,endingEnd:au}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case cu:r=t,a=2*e-n;break;case lu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case cu:o=t,c=2*n-e;break;case lu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,_=f*g-f*x;for(let I=0;I!==a;++I)r[I]=m*o[h+I]+b*o[l+I]+y*o[c+I]+_*o[u+I];return r}},Yl=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Zl=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Gn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $l(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case oa:e=this.InterpolantFactoryMethodDiscrete;break;case yl:e=this.InterpolantFactoryMethodLinear;break;case nc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&W_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=yl;var vs=class extends Gn{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="bool";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=oa;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jl=class extends Gn{};Jl.prototype.ValueTypeName="color";var Kl=class extends Gn{};Kl.prototype.ValueTypeName="number";var jl=class extends fr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pa=class extends Gn{InterpolantFactoryMethodLinear(t){return new jl(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Gn{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=oa;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Gn{};Ql.prototype.ValueTypeName="vector";var th=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null}}},X_=new th,eh=class{constructor(t){this.manager=t!==void 0?t:X_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Pt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},La=class extends ro{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Nc=new Qt,gf=new U,xf=new U,nh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new gt(1,1),this._viewportCount=1,this._viewports=[new Ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gf.setFromMatrixPosition(t.matrixWorld),e.position.copy(gf),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),Nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ih=class extends nh{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ua=class extends ro{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var gh="\\[\\]\\.:\\/",q_=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",$_="[^"+gh.replace("\\.","")+"]",Y_=/((?:WC+[\/:])*)/.source.replace("WC",xh),Z_=/(WCOD+)?/.source.replace("WCOD",$_),J_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),K_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),j_=new RegExp("^"+Y_+Z_+J_+K_+"$"),Q_=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(q_,"")}static parseTrackName(t){let e=j_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Q_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=sh;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wi=(i,t,e)=>{let n=Math.imul(i+e*131,374761393)+Math.imul(t+e*17,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function rn(i,t,e,n=0){let s=i*e,r=t*e,o=Math.floor(s),a=Math.floor(r),c=s-o,l=r-a,h=c*c*(3-2*c),u=l*l*(3-2*l),d=m=>(m%e+e)%e,f=Wi(d(o),d(a),n),p=Wi(d(o+1),d(a),n),x=Wi(d(o),d(a+1),n),g=Wi(d(o+1),d(a+1),n);return f+(p-f)*h+(x-f)*u+(f-p-x+g)*h*u}var Ye=(i,t,e,n=4,s=0)=>{let r=0,o=.5,a=0;for(let c=0;c<n;c++)r+=rn(i,t,e<<c,s+c)*o,a+=o,o*=.5;return r/a},Ba=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,e},Va=4,Wf=i=>Va=i;function Wn(i,t,e={}){let n=Ba(i),s=n.getContext("2d"),r=s.createImageData(i,i),o=new Float32Array(i*i);for(let l=0;l<i;l++)for(let h=0;h<i;h++){let u=t(h/i,l/i),d=(l*i+h)*4;r.data[d]=u[0],r.data[d+1]=u[1],r.data[d+2]=u[2],r.data[d+3]=255,o[l*i+h]=u[3]||0}s.putImageData(r,0,0);let a=new gs(n);a.wrapS=a.wrapT=or,a.colorSpace=We,a.anisotropy=Va;let c=null;if(e.n){let l=Ba(i),h=l.getContext("2d"),u=h.createImageData(i,i);for(let d=0;d<i;d++)for(let f=0;f<i;f++){let p=o[d*i+(f+i-1)%i],x=o[d*i+(f+1)%i],g=o[(d+i-1)%i*i+f],m=o[(d+1)%i*i+f],b=(p-x)*e.n,y=(m-g)*-e.n,_=1/Math.hypot(b,y,1),I=(d*i+f)*4;u.data[I]=(b*_*.5+.5)*255,u.data[I+1]=(-y*_*.5+.5)*255,u.data[I+2]=(_*.5+.5)*255,u.data[I+3]=255}h.putImageData(u,0,0),c=new gs(l),c.wrapS=c.wrapT=or,c.anisotropy=Va}return{map:a,normalMap:c}}var Le=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],_h=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Ue=(i,t,e)=>{let n=_h((e-i)/(t-i));return n*n*(3-2*n)},Xf={grass:()=>Wn(512,(i,t)=>{let e=Ye(i,t,8,5,1),n=rn(i,t,128,3),s=rn(i*1,t,64,5),r=Ye(i,t,4,3,9),o=Le([78,82,38],[134,126,70],e);o=Le(o,[150,132,82],Ue(.55,.8,r)*.55);let a=.66+n*.42+s*.18;return[o[0]*a,o[1]*a,o[2]*a,n*.6+e*.5]},{n:3}),dirt:()=>Wn(512,(i,t)=>{let e=Ye(i,t,6,5,21),n=rn(i,t,96,22),s=Ue(.78,.86,rn(i,t,48,23)),r=Le([134,92,58],[176,130,88],e);r=Le(r,[150,140,126],s*.6);let o=.82+n*.28;return[r[0]*o,r[1]*o,r[2]*o,e*.8+n*.3+s*.8]},{n:3}),mud:()=>Wn(512,(i,t)=>{let e=Ye(i,t,5,5,31),n=rn(i,t,80,32),s=Le([72,60,40],[112,96,62],e),r=.8+n*.3;return[s[0]*r,s[1]*r,s[2]*r,e+n*.25]},{n:2.4}),brick:()=>Wn(512,(i,t)=>{let s=Math.floor(t*24),r=i*10+(s&1?.5:0),o=Math.floor(r)%10,a=r-Math.floor(r),c=t*24-s,l=Math.min(Ue(0,.06,a)*Ue(0,.06,1-a),Ue(0,.14,c)*Ue(0,.14,1-c)),h=Wi(o,s,41),u=Ye(i,t,6,5,42),d=rn(i,t,140,43),f=Le([132,62,40],[182,102,66],h);f=Le(f,[92,60,46],Ue(.7,1,Wi(o,s,44))*.7),f=Le([126,112,94],f,l),f=Le(f,[70,68,52],Ue(.56,.82,u)*.6);let p=.78+d*.34;return[f[0]*p,f[1]*p,f[2]*p,l*.9+h*.2+d*.2]},{n:3.4}),plaster:()=>Wn(512,(i,t)=>{let e=Ye(i,t,4,6,51),n=rn(i,t,120,52),s=Ye(i,t*.18,14,4,53),r=30,o=12,a=Math.floor(t*r),c=i*o+(a&1?.5:0),l=c-Math.floor(c),h=t*r-a,u=Ue(0,.08,Math.min(l,1-l))*Ue(0,.16,Math.min(h,1-h)),d=Ue(.6,.68,e),f=Le([176,160,132],[132,120,98],s);f=Le(f,[72,68,54],Ue(.42,.8,s)*.75),f=Le(f,[96,98,70],Ue(.45,.8,Ye(i,t,9,4,57))*.45),f=Le(f,Le([104,90,74],[142,82,56],u),d);let p=.86+n*.2;return[f[0]*p,f[1]*p,f[2]*p,(1-d)*.9+u*d*.5+n*.1]},{n:3}),wood:()=>Wn(512,(i,t)=>{let n=Math.floor(i*8),s=i*8-n,r=Ue(0,.05,Math.min(s,1-s)),o=Wi(n,3,61),a=Ye(i*3%1,(t*.12+o)%1,24,4,62+n),c=rn(i*1,t*.25,180,63),l=Le([82,50,30],[142,92,56],a*.7+o*.3);l=Le(l,[118,104,88],Ue(.6,.95,o)*.35);let h=(.5+r*.5)*(.84+c*.26);return[l[0]*h,l[1]*h,l[2]*h,r*.8+a*.4]},{n:2.6}),roof:()=>Wn(512,(i,t)=>{let s=Math.floor(t*16),r=i*16+(s&1?.5:0),o=Math.floor(r)%16,a=r-Math.floor(r),c=t*16-s,l=1-Math.pow(Math.abs(a-.5)*2,2.2),h=Ue(0,.5,c+l*.12),u=Wi(o,s,71),d=Ye(i,t,5,4,72),f=rn(i,t,150,73),p=Le([138,56,34],[190,92,56],u);p=Le(p,[86,60,46],Ue(.55,.85,d)*.7);let x=(.45+.55*h)*(.8+.2*l)*(.86+f*.24);return[p[0]*x,p[1]*x,p[2]*x,h*.7+l*.4+(1-c)*.5]},{n:3.4}),thatch:()=>Wn(512,(i,t)=>{let e=rn(i,t*.08,220,81),n=rn(i,t*.2,90,82),s=t*9%1,r=Ye(i,t,6,3,83),o=Le([112,92,58],[178,154,104],e*.6+n*.4);o=Le(o,[88,80,62],r*.6);let a=.55+.45*Ue(0,.7,s)+(e-.5)*.3;return[o[0]*a,o[1]*a,o[2]*a,e*.7+(1-s)*.5]},{n:3}),cloth:()=>Wn(128,(i,t)=>{let e=(Math.sin(i*402)+Math.sin(t*402))*.12+.86+rn(i,t,40,91)*.12;return[255*e,255*e,255*e,e]},{n:1}),hide:()=>Wn(256,(i,t)=>{let e=Ye(i,t,10,5,95),n=1-Math.abs(rn(i,t,26,96)*2-1),s=rn(i,t,110,97),r=.74+e*.36+s*.08-Ue(.86,1,n)*.18;return[255*r,250*r,244*r,e*.4-Ue(.8,1,n)*.7]},{n:3})};function qf(){return Wn(256,(i,t)=>{let e=0;for(let n=0;n<7;n++){let s=1+n*1,r=[[3,1],[-2,4],[5,-3],[1,7],[-6,5],[8,2],[-4,-9]][n];e+=Math.sin((i*r[0]+t*r[1])*6.2832+n*1.7)/s*.5}return[0,0,0,e+Ye(i,t,16,3,7)*.8]},{n:7}).normalMap}function $f(i){let t=Ba(256),e=t.getContext("2d");e.clearRect(0,0,256,256);let n=(r,o)=>r+Math.random()*(o-r);if(i==="palm"){e.translate(128,250);for(let r=0;r<60;r++){let o=-r*4,a=70*Math.sin(Math.min(1,(r+8)/40)*1.57)*(1-r/75);for(let c of[-1,1])e.strokeStyle=`rgb(${n(58,96)|0},${n(88,124)|0},${n(28,48)|0})`,e.lineWidth=n(3,5),e.beginPath(),e.moveTo(0,o),e.quadraticCurveTo(c*a*.6,o-14,c*a,o+n(4,26)),e.stroke()}e.strokeStyle="#8a7a45",e.lineWidth=4,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-240),e.stroke()}else if(i==="rice")for(let r=0;r<90;r++){let o=n(20,236),a=n(-34,34),c=n(120,235);e.strokeStyle=`rgb(${n(120,196)|0},${n(142,176)|0},${n(48,80)|0})`,e.lineWidth=n(2,4),e.beginPath(),e.moveTo(o,256),e.quadraticCurveTo(o+a*.2,256-c*.6,o+a,256-c),e.stroke(),r%3===0&&(e.strokeStyle=`rgb(${n(206,232)|0},${n(178,196)|0},92)`,e.lineWidth=5,e.beginPath(),e.moveTo(o+a,256-c),e.quadraticCurveTo(o+a*1.4,256-c-6,o+a*1.7,256-c+22),e.stroke())}else if(i==="bam")for(let r=0;r<150;r++){let o=n(14,242),a=n(14,242),c=n(-1.2,1.2)+1.57;e.save(),e.translate(o,a),e.rotate(c),e.fillStyle=`rgb(${n(98,152)|0},${n(124,160)|0},${n(44,74)|0})`,e.beginPath(),e.ellipse(0,0,n(16,26),n(2.5,4.5),0,0,7),e.fill(),e.restore()}else for(let r=0;r<520;r++){let o=n(0,6.28),a=Math.sqrt(Math.random())*118,c=128+Math.cos(o)*a,l=128+Math.sin(o)*a,h=1-l/256;e.save(),e.translate(c,l),e.rotate(n(0,6.28));let u=.55+h*.55;e.fillStyle=`rgb(${n(48,92)*u|0},${n(76,118)*u|0},${n(24,46)*u|0})`,e.beginPath(),e.ellipse(0,0,n(7,12),n(4,6.5),0,0,7),e.fill(),e.restore()}let s=new gs(t);return s.colorSpace=We,s.anisotropy=Va,s}function Yf(){let i=Ba(128),t=i.getContext("2d"),e=t.createImageData(128,128);for(let n=0;n<128;n++)for(let s=0;s<128;s++){let r=s/64-1,o=n/64-1,a=Math.hypot(r,o),c=_h(1-a)*(.4+Ye(s/128,n/128,5,4,5)*1.1),l=(n*128+s)*4;e.data[l]=e.data[l+1]=e.data[l+2]=255,e.data[l+3]=255*_h(c*c*1.5)}return t.putImageData(e,0,0),new gs(i)}function _i(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new _e,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Zf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let p=Zf(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Zf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new de(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);a.setComponent(d+u,p,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var tv=i=>new Pt(i),ev=new Qt,nv=new Rn,Z=(i,t=0,e=0,n=0,s=0,r=0,o=0,a=1)=>(i.applyMatrix4(ev.makeRotationFromEuler(nv.set(s,r,o)).scale(typeof a=="number"?new U(a,a,a):new U(...a)).setPosition(t,e,n)),i),_r=i=>i.index?i.toNonIndexed():i,Pn=class{constructor(){this.L=[]}add(t,e,n={}){t=_r(t);let s=t.attributes.position.count,r=tv(e),o=new Float32Array(s*3),a=new Float32Array(s*4),c=new Float32Array(s*3),l=n.p||[0,0,0],h=t.attributes.position,u=1e9,d=-1e9;for(let f=0;f<s;f++)u=Math.min(u,h.getY(f)),d=Math.max(d,h.getY(f));for(let f=0;f<s;f++){let p=(n.sh==null?.82:n.sh)+(1-(n.sh==null?.82:n.sh))*(h.getY(f)-u)/(d-u+1e-5);o[f*3]=r.r*p,o[f*3+1]=r.g*p,o[f*3+2]=r.b*p,a[f*4]=n.j||0,a[f*4+1]=n.f||0,a[f*4+2]=n.k||0,a[f*4+3]=n.t||0,c[f*3]=l[0],c[f*3+1]=l[1],c[f*3+2]=l[2]}return t.setAttribute("color",new de(o,3)),t.setAttribute("aJ",new de(a,4)),t.setAttribute("aP",new de(c,3)),t.attributes.uv||t.setAttribute("uv",new de(new Float32Array(s*2),2)),this.L.push(t),this}out(t=1){let e=_i(this.L);e.scale(t,t,t);let n=e.attributes.aP;for(let s=0;s<n.array.length;s++)n.array[s]*=t;return e.computeBoundingSphere(),e}},Oe=(i,t,e=6)=>new Qr(i,t,2,e),Dt=(i,t,e,n=8,s)=>new xs(i,t,e,n,1,!!s),pe=(i,t=9,e=7)=>new Vi(i,t,e),Re=(i,t,e)=>new Oi(i,t,e),Kn=(i,t=10)=>new jr(i.map(e=>new gt(e[0],e[1])),t),Xi="#9a6440",Ha="#84532f",iv="#1c1512",He="#6b4527",Ga="#b9bcc0",Ln="#c99a3a";function Jn(i,t={}){let e=t.x||0,n=t.y||0,s=t.z||0,r=t.sit,o=n+.84,a=(f,p)=>{let x=e+f*.105;if(r){i.add(Z(Oe(.075,.34),x+f*.1,o-.02,s+.2,1.35,0,f*.35),Xi),i.add(Z(Oe(.058,.3),x+f*.17,o-.25,s+.4,.1,0,0),Ha);return}let g=[x,o,s];i.add(Z(Oe(.082,.3),x,o-.2,s),Xi,{j:1,f:p,p:g}),i.add(Z(Oe(.06,.32),x,o-.62,s),Ha,{j:1,f:p,k:1,p:g}),i.add(Z(Re(.085,.055,.2),x,o-.82,s+.045),Ha,{j:1,f:p,k:1,p:g})};a(1,0),a(-1,Math.PI),i.add(Z(Kn([[.02,-.26],[.16,-.24],[.2,-.1],[.185,.04],[.15,.12]],9),e,o+.02,s,0,0,0,[1,1,.82]),"#ffffff",{t:1}),i.add(Z(Dt(.165,.17,.07,9),e,o+.14,s,0,0,0,[1,1,.8]),t.sash||"#8c2a20"),i.add(Z(Kn([[.14,0],[.165,.12],[.2,.3],[.205,.4],[.13,.49],[.05,.52]],9),e,o+.13,s,0,0,0,[1,1,.68]),t.vest||Xi,{t:t.vt||0}),t.armor&&(i.add(Z(Dt(.21,.185,.34,9,1),e,o+.36,s,0,0,0,[1,1,.72]),"#5a3a22"),i.add(Z(Dt(.216,.2,.05,9,1),e,o+.42,s,0,0,0,[1,1,.72]),Ln));let c=o+.78;i.add(Z(Dt(.05,.055,.1,7),e,c-.12,s),Xi),i.add(Z(pe(.112),e,c,s,0,0,0,[.92,1.12,1]),Xi),i.add(Z(pe(.118,9,5),e,c+.03,s-.02,0,0,0,[.96,.98,1.02]),iv),i.add(Z(pe(.1,8,5),e,c-.015,s+.025,0,0,0,[.9,1.02,.92]),Xi),t.hat==="cone"?i.add(Z(Kn([[.25,0],[.2,.05],[.1,.13],[.02,.2]],10),e,c+.05,s),"#b89a5c"):t.hat==="helm"?(i.add(Z(Kn([[.15,0],[.14,.08],[.08,.17],[.03,.22],[.015,.32],[.001,.34]],10),e,c+.03,s),t.hc||"#7a2c1f",{t:t.ht||0}),i.add(Z(Dt(.155,.16,.035,10,1),e,c+.05,s),Ln)):t.hat==="band"?i.add(Z(Dt(.121,.123,.045,9,1),e,c+.055,s),"#ffffff",{t:1}):t.hat==="turban"&&i.add(Z(pe(.13,9,5),e,c+.09,s,0,0,0,[1,.6,1]),"#efe6d2");let l=o+.52,h=[e-.225,l,s],u=[e+.225,l,s],d=(f,p)=>(i.add(Z(pe(.066,7,5),f[0],f[1],f[2]),t.vest||Xi,{j:p,p:f}),i.add(Z(Oe(.05,.2),f[0],f[1]-.15,f[2]+.02,.1),Xi,{j:p,p:f}),i.add(Z(Oe(.041,.19),f[0],f[1]-.37,f[2]+.13,-.75),Ha,{j:p,p:f}),[f[0],f[1]-.45,f[2]+.24]);return{r:d(h,2),l:d(u,3),p1:h,p2:u}}var sv=(i,t,e,n=2,s=.72)=>{i.add(Z(Dt(.02,.02,.24,6),t[0],t[1],t[2],1.35),"#2a1a12",{j:n,p:e}),i.add(Z(Re(.016,.06,s),t[0],t[1]+.1,t[2]+s*.52,-.2),Ga,{j:n,p:e}),i.add(Z(Dt(.05,.05,.02,8),t[0],t[1]+.03,t[2]+.12,1.35),Ln,{j:n,p:e})},rv=(i,t=0,e=0)=>{let n="#6a3f22",s="#38200f";i.add(Z(Oe(.3,.78,9),t,1.16,e,1.57,0,0,[1,1,1.05]),n),i.add(Z(pe(.33),t,1.2,e-.5),n),i.add(Z(pe(.3),t,1.17,e+.46),n),i.add(Z(Dt(.13,.24,.72,8),t,1.6,e+.76,.62),n,{j:8,p:[t,1.3,e+.55]}),i.add(Z(Oe(.115,.32,8),t,1.92,e+1.1,1.95),n,{j:8,p:[t,1.3,e+.55]}),i.add(Z(Dt(.07,.08,.16,7),t,1.8,e+1.32,1.9),s,{j:8,p:[t,1.3,e+.55]}),i.add(Z(Re(.05,.5,.16),t,1.78,e+.66,.62),s,{j:8,p:[t,1.3,e+.55]});for(let r of[-1,1])i.add(Z(new $e(.04,.13,5),t+r*.07,2.08,e+.98),n,{j:8,p:[t,1.3,e+.55]});i.add(Z(Oe(.06,.6,6),t,1,e-.88,-.35),s,{j:9,p:[t,1.35,e-.78]}),[[.17,.5,0],[-.17,.5,2.6],[.17,-.5,3.6],[-.17,-.5,1]].forEach(([r,o,a])=>{let c=[t+r,1,e+o];i.add(Z(Oe(.1,.3),t+r,.86,e+o),n,{j:1,f:a,p:c}),i.add(Z(Oe(.055,.36),t+r,.38,e+o),s,{j:1,f:a,k:1,p:c}),i.add(Z(Dt(.07,.08,.1,7),t+r,.07,e+o),"#1a120c",{j:1,f:a,k:1,p:c})}),i.add(Z(Oe(.315,.3,9),t,1.24,e-.05,1.57,0,0,[1,1,1]),"#ffffff",{t:1})};function ov(i){let t="#79706a",e="#645c57";i.add(Z(pe(1,14,10),0,2.05,-.25,0,0,0,[.86,.9,1.42]),t),i.add(Z(pe(.8,12,9),0,2.1,-1.05,0,0,0,[1,1,.9]),t),i.add(Z(pe(.78,12,9),0,2.2,.85,0,0,0,[.95,1,.85]),t);let n=[0,2.5,1.2];i.add(Z(pe(.56,12,9),0,2.72,1.62,0,0,0,[.92,1.05,1]),t,{j:8,p:n});for(let r of[-1,1])i.add(Z(pe(.24,8,6),r*.2,3.12,1.6),t,{j:8,p:n}),i.add(Z(pe(.5,9,7),r*.66,2.62,1.32,0,r*-.5,0,[.95,1.15,.12]),e,{j:5,f:r,p:[r*.42,2.7,1.38]}),i.add(Z(new Gi(new Bi(new U(r*.24,2.36,1.98),new U(r*.36,1.95,2.5),new U(r*.26,2.15,2.95)),6,.055,6),0,0,0),"#e9dfc4",{j:8,p:n}),i.add(Z(pe(.035,6,5),r*.42,2.86,1.98),"#120c08",{j:8,p:n});for(let r=0;r<6;r++){let o=r/5;i.add(Z(Dt(.2-.022*r,.23-.022*r,.42,8),0,2.4-r*.35,2.12+Math.sin(o*2.6)*.16,-.12+o*.2),r%2?t:e,{j:4,f:o,p:[0,2.55,2.02]})}[[.46,.72,0],[-.46,.72,2.8],[.46,-1.05,3.7],[-.46,-1.05,.9]].forEach(([r,o,a])=>{let c=[r,1.7,o];i.add(Z(Dt(.33,.27,1,9),r,1.25,o),t,{j:1,f:a,p:c}),i.add(Z(Dt(.25,.27,.84,9),r,.42,o),e,{j:1,f:a,k:1,p:c})}),i.add(Z(Oe(.045,.8,5),0,1.7,-1.86,-.15),e,{j:9,p:[0,2.4,-1.72]}),i.add(Z(new Vi(1.03,14,6,0,6.283,0,1.35),0,2.08,-.28,0,0,0,[.88,.92,1]),"#ffffff",{t:1}),i.add(Z(Dt(.9,.93,.09,14,1),0,2.24,-.28,0,0,0,[.98,1,1.1]),Ln),i.add(Z(Re(1.05,.1,1.25),0,3,-.4),He);for(let r of[-1,1]){i.add(Z(Re(.06,.34,1.25),r*.52,3.2,-.4),"#7a2c1f");for(let o of[-1,1])i.add(Z(Dt(.03,.03,1.35,6),r*.48,3.7,-.4+o*.55),He)}i.add(Z(Re(1.05,.34,.06),0,3.2,-1.02),"#7a2c1f");for(let r=0;r<3;r++)i.add(Z(new $e(.92-r*.22,.34,4,1),0,4.42+r*.24,-.4,0,.785),r===1?Ln:"#8a2f20");i.add(Z(new $e(.05,.5,6),0,5.2,-.4),Ln),Jn(i,{y:2.2,z:.95,sit:1,hat:"band"});let s=Jn(i,{y:2.34,z:-.35,sit:1,hat:"helm",armor:1});i.add(Z(Dt(.024,.024,2.5,6),s.r[0],s.r[1]+.1,s.r[2]+.55,1.2),He,{j:2,p:s.p1}),i.add(Z(new $e(.06,.36,6),s.r[0],s.r[1]+.6,s.r[2]+1.85,1.2),Ga,{j:2,p:s.p1})}function av(i){let e=[],n=[],s=c=>{let l=c*2-1;return[Math.pow(1-Math.pow(Math.abs(l),2.6),.8)*.98+.04,.16+Math.pow(Math.abs(l),3)*(l>0?1.7:1.3)]};for(let c=0;c<=14;c++){let l=c/14,h=(l-.5)*8.6,[u,d]=s(l);e.push(-u,d+.62,h,-u*.72,d+.02,h,0,d-.3,h,u*.72,d+.02,h,u,d+.62,h)}for(let c=0;c<14;c++)for(let l=0;l<4;l++){let h=c*5+l,u=h+5;n.push(h,h+1,u,u,h+1,u+1)}let r=new _e;r.setAttribute("position",new qt(e,3));let o=n.slice();for(let c=0;c<n.length;c+=3)o.push(n[c],n[c+2],n[c+1]);r.setIndex(o);let a=r.toNonIndexed();a.computeVertexNormals(),i.add(a,"#5b2c1c",{sh:.6});for(let c of[-1,1]){let l=[];for(let h=0;h<=14;h++){let u=h/14,[d,f]=s(u);l.push(new U(c*d,f+.64,(u-.5)*8.6))}i.add(new Gi(new ur(l),20,.055,5),Ln)}i.add(Z(Re(1.5,.06,5.4),0,.5,0),He),i.add(Z(new $e(.09,.7,6),0,2.6,4.5,.35),Ln),i.add(Z(new $e(.08,.6,6),0,2.15,-4.5,-.4),Ln);for(let c=0;c<4;c++)for(let l of[-1,1]){let h=1.7-c*1,u=new Pn;Jn(i,{x:l*.5,y:-.12,z:h,sit:1,hat:"band"}),i.add(Z(Dt(.022,.022,1.9,5),l*1.25,.86,h+.35,.2,0,l*1.05),"#a8824c",{j:7,f:l,p:[l*.7,1.15,h+.3]}),i.add(Z(Re(.05,.5,.2),l*1.98,.44,h+.4,.2,0,l*1.05),"#ffffff",{j:7,f:l,p:[l*.7,1.15,h+.3],t:1})}i.add(Z(Dt(.11,.17,1.15,9),0,1,3,1.5),"#4c4438"),i.add(Z(Re(.4,.34,.7),0,.72,2.75),He);for(let c of[-1,1])for(let l of[-1,1])i.add(Z(Dt(.03,.03,1.5,5),c*.55,1.25,-2.35+l*.6),He);i.add(Z(new xs(.82,.82,1.7,10,1,!0,-1.15,2.3),0,1.46,-2.35,1.5708,0,3.1416,[1,1,.7]),"#b08d52"),i.add(Z(Dt(.02,.02,1.7,5),0,2.1,-3.5),He),i.add(Z(Re(.03,.5,.8),0,2.65,-3.9),"#ffffff",{t:1})}function cv(i){for(let t of[-1,1]){let e=[t*.52,.55,0];i.add(Z(new Hi(.48,.065,6,16),t*.52,.55,0,0,1.5708),He,{j:6,p:e}),i.add(Z(Dt(.1,.1,.16,8),t*.52,.55,0,0,0,1.5708),"#3a2a1c",{j:6,p:e});for(let n=0;n<4;n++)i.add(Z(Re(.05,.92,.05),t*.52,.55,0,n*.785),He,{j:6,p:e})}i.add(Z(Re(.62,.16,1),0,.66,-.1),"#5a3a20"),i.add(Z(Re(.16,.14,1.7),0,.42,-1,-.22),"#5a3a20"),i.add(Z(Kn([[.02,-.85],[.13,-.8],[.24,-.68],[.22,-.2],[.2,-.1],[.19,.3],[.155,.95],[.2,1.02],[.2,1.1],[.13,1.1],[.12,.6]],12),0,.94,.12,1.42),"#6a5a36");for(let t of[-.3,.2,.7])i.add(Z(new Hi(.215-t*.03,.022,5,12),0,.98+t*.14,.12+t),Ln);for(let t of[-1,1]){let e=Jn(i,{x:t*.95,z:-.7,hat:"cone"});t>0&&(i.add(Z(Dt(.02,.02,1.5,5),e.r[0],e.r[1]+.2,e.r[2]+.1,.5),He,{j:2,p:e.p1}),i.add(Z(pe(.07,6,5),e.r[0],e.r[1]+.85,e.r[2]+.46),"#3a2a1c",{j:2,p:e.p1}))}}function lv(i){for(let t of[-1,1]){let e=[t*.8,.72,-.6];i.add(Z(new Hi(.66,.06,6,18),t*.8,.72,-.6,0,1.5708),He,{j:6,p:e});for(let n=0;n<5;n++)i.add(Z(Re(.045,1.28,.045),t*.8,.72,-.6,n*.628),He,{j:6,p:e})}i.add(Z(Re(1.25,.1,2.2),0,.95,-.6),He);for(let t=0;t<5;t++)for(let e=0;e<3;e++)i.add(Z(Oe(.2,.3,7),-.4+e*.4,1.16+(t>2?.32:0),-1.35+t%3*.62+(t>2?.3:0),0,0,1.5708),"#d8c08a");i.add(Z(new xs(.85,.85,1.9,10,1,!0,-1.3,2.6),0,1.35,-.6,1.5708,0,3.1416,[1,1,.8]),"#b7965a");for(let t of[-.42,.42]){let e="#4a4340";i.add(Z(Oe(.34,.9,9),t,1,1.75,1.57),e),i.add(Z(pe(.24),t,1.02,2.62,0,0,0,[.85,.85,1.3]),e,{j:8,p:[t,1.1,2.2]});for(let n of[-1,1])i.add(new Gi(new Bi(new U(t+n*.12,1.2,2.55),new U(t+n*.5,1.25,2.35),new U(t+n*.42,1.45,1.95)),5,.04,5),"#1e1a18",{j:8,p:[t,1.1,2.2]});[[.16,2.2,0],[-.16,2.2,3],[.16,1.25,3.4],[-.16,1.25,.4]].forEach(([n,s,r])=>{let o=[t+n,.75,s];i.add(Z(Oe(.1,.2),t+n,.62,s),e,{j:1,f:r,p:o}),i.add(Z(Oe(.065,.25),t+n,.24,s),e,{j:1,f:r,k:1,p:o})})}i.add(Z(Dt(.04,.04,1.3,5),0,1.3,2.3,0,0,1.5708),He),i.add(Z(Dt(.04,.05,2.4,5),0,1.12,1.1,1.5),He),Jn(i,{y:.35,z:.3,sit:1,hat:"cone"})}var oo={dab(){let i=new Pn,t=Jn(i,{hat:"band",sash:"#c99a3a"});return sv(i,t.r,t.p1),i.add(Z(Kn([[.02,.09],[.2,.06],[.32,0],[.34,-.02]],14),t.l[0]+.06,t.l[1]+.1,t.l[2]+.06,1.35),"#7a2c1f",{j:3,p:t.p2}),i.add(Z(pe(.07,8,5),t.l[0]+.06,t.l[1]+.11,t.l[2]+.14),Ln,{j:3,p:t.p2}),i.out(1.36)},hok(){let i=new Pn,t=Jn(i,{hat:"helm",armor:1});return i.add(Z(Dt(.022,.022,2.7,6),t.r[0],t.r[1]+.2,t.r[2]+.3,1),He,{j:2,p:t.p1}),i.add(Z(new $e(.055,.34,6),t.r[0],t.r[1]+1.02,t.r[2]+1.58,1),Ga,{j:2,p:t.p1}),i.add(Z(pe(.07,6,5),t.r[0],t.r[1]+.86,t.r[2]+1.33),"#b22a1e",{j:2,p:t.p1}),i.out(1.36)},tha(){let i=new Pn,t=Jn(i,{hat:"cone",vest:"#cdbb95"});i.add(Z(new Hi(.62,.02,5,14,2.3),t.l[0],t.l[1]+.05,t.l[2]-.42,0,1.5708,1.99,[1,1,1]),He,{j:3,p:t.p2}),i.add(Z(Dt(.006,.006,1.14,4),t.l[0],t.l[1]+.05,t.l[2]-.17),"#e8e0cc",{j:3,p:t.p2}),i.add(Z(Dt(.075,.06,.5,8),.12,1.32,-.2,-.35,0,.4),"#5a3a20");for(let e=0;e<4;e++)i.add(Z(Re(.02,.12,.05),.2+e*.02,1.62,-.27+e*.02,-.35,0,.4),"#f0ead8");return i.out(1.36)},mo(){let i=new Pn,t=Jn(i,{hat:"turban",vest:"#efe6d2",sash:"#3f7a4a"});return i.add(Z(Re(.34,.26,.2),t.l[0],t.l[1]-.12,t.l[2]),"#8a5a30",{j:3,p:t.p2}),i.add(Z(Re(.35,.05,.21),t.l[0],t.l[1]-.06,t.l[2]),Ln,{j:3,p:t.p2}),i.add(Z(Kn([[.02,0],[.1,.02],[.11,.12],[.07,.15]],9),t.r[0],t.r[1],t.r[2]+.05),"#3f7a4a",{j:2,p:t.p1}),i.out(1.36)},ma(){let i=new Pn;rv(i);let t=Jn(i,{y:.56,z:-.05,sit:1,hat:"helm",armor:1});return i.add(Z(Dt(.022,.022,2.3,6),t.r[0],t.r[1]+.1,t.r[2]+.4,1.25),He,{j:2,p:t.p1}),i.add(Z(new $e(.05,.3,6),t.r[0],t.r[1]+.51,t.r[2]+1.6,1.25),Ga,{j:2,p:t.p1}),i.out(1.3)},chang(){let i=new Pn;return ov(i),i.out(1.14)},puen(){let i=new Pn;return cv(i),i.out(1.3)},ruea(){let i=new Pn;return av(i),i.out(1.08)},kw(){let i=new Pn;return lv(i),i.out(1.2)}},on=class{constructor(){this.m={}}g(t,e,n=0,s=0,r=0,o=0,a=0,c=0,l=1,h=0){if(e=_r(Z(e,n,s,r,o,a,c,l)),h){let u=e.attributes.position,d=e.attributes.normal,f=e.attributes.uv;for(let p=0;p<u.count;p++){let x=Math.abs(d.getX(p)),g=Math.abs(d.getY(p)),m=Math.abs(d.getZ(p));g>x&&g>m?f.setXY(p,u.getX(p)*h,u.getZ(p)*h):x>m?f.setXY(p,u.getZ(p)*h,u.getY(p)*h):f.setXY(p,u.getX(p)*h,u.getY(p)*h)}}return(this.m[t]=this.m[t]||[]).push(e),this}b(t,e,n,s,r,o,a,c={}){return this.g(t,Re(e,n,s),r,o,a,c.rx||0,c.ry||0,c.rz||0,1,c.uv||.35)}c(t,e,n,s,r,o,a,c=8,l=.35){return this.g(t,Dt(e,n,s,c),r,o,a,0,0,0,1,l)}out(){let t={};for(let e in this.m)t[e]=_i(this.m[e]);return t}roof(t,e,n,s,r,o,a,c=0,l={}){let u=[],d=[],f=[],p=b=>{let y=1-b;return[e/2*(y*.82+y*y*y*.18+0),s*(1-Math.pow(y,.72))]},x=[];for(let b=0;b<=7;b++)x.push(p(b/7));for(let b of[-1,1])for(let y=0;y<7;y++){let _=x[y],I=x[y+1],C=n/2,P=y/7*s*.42,T=(y+1)/7*s*.42,M=[[b*_[0],_[1],-C,0,P],[b*_[0],_[1],C,n*.2,P],[b*I[0],I[1],C,n*.2,T],[b*I[0],I[1],-C,0,T]],v=b>0?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(let N of v)u.push(M[N][0],M[N][1],M[N][2]),d.push(M[N][3],M[N][4]);let E=b>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];for(let N of E)u.push(M[N][0],M[N][1]-.08,M[N][2]),d.push(M[N][3],M[N][4])}let g=new _e;g.setAttribute("position",new qt(u,3)),g.setAttribute("uv",new qt(d,2)),g.computeVertexNormals(),this.g(t,g,r,o,a,0,c);let m=l.gb||"wood";for(let b of[-1,1]){let y=new to;y.moveTo(-x[0][0]*.94,0);for(let M=1;M<=7;M++)y.lineTo(-x[M][0]*.94,x[M][1]-.08);for(let M=6;M>=0;M--)y.lineTo(x[M][0]*.94,x[M][1]-.08);let _=new Ia(y),I=Math.cos(c),C=Math.sin(c),P=b*(n/2-.35);b<0&&_.rotateY(Math.PI),this.g(m,_,r+C*P,o,a+I*P,0,c,0,1,.35);for(let M of[-1,1]){let v=x.map((N,L)=>new U(M*N[0]*1.03,N[1]+.06,b*(n/2+.05))),E=new Gi(new ur(v),10,.1,4);this.g(l.gold?"gold":"red",E,r,o,a,0,c)}let T=new Gi(new Bi(new U(0,s,b*(n/2)),new U(0,s+.55,b*(n/2+.7)),new U(0,s+1.15,b*(n/2+.35))),6,.09,5);this.g("gold",T,r,o,a,0,c)}return this}posts(t,e,n,s,r,o=0){for(let a of e)for(let c of n)this.c(t,s,s*1.08,r,a,o+r/2,c,7);return this}flag(t,e,n){return this.c("wood",.06,.08,n,t,n/2,e,6),this.g("cloth",Re(.05,1.1,2.1),t,n-.75,e+1.1),this}stair(t,e,n,s,r,o=0){let a=Math.cos(o),c=Math.sin(o);for(let l=0;l<r;l++){let h=(r-l)*.42;this.b("wood",n,.12,.45,t+c*h,(l+.5)/r*s,e+a*h,{ry:o})}return this}},yh={hq(){let i=new on;i.b("brick",14.4,1.5,14.4,0,.35,0),i.b("plas",13.6,.5,13.6,0,1.3,0),i.b("brick",10.6,.9,10.6,0,1.9,0),i.b("plas",10.2,.2,10.2,0,2.4,0);for(let t of[-1,1])for(let e of[-1,1])i.c("gold",.12,.34,1.7,t*6.3,2.35,e*6.3,8);i.posts("red",[-3.9,-1.4,1.4,3.9],[-3.9,-1.3,1.3,3.9],.23,4.2,2.4),i.b("gold",8.6,.28,8.6,0,6.6,0),i.b("wood",7.4,3.3,4.6,0,4.2,-1.2),i.roof("roof",10.6,11.2,3.6,0,6.6,0,0,{gold:1,gb:"red"}),i.roof("roof",10.6,11.2,3.6,0,6.6,0,Math.PI/2,{gold:1,gb:"red"}),i.roof("roof",7.2,7.6,3.3,0,8.5,0,0,{gold:1,gb:"gold"}),i.roof("roof",7.2,7.6,3.3,0,8.5,0,Math.PI/2,{gold:1,gb:"gold"});for(let t=0;t<6;t++)i.g("gold",Dt(1.35-t*.2,1.6-t*.2,.42,4),0,11.2+t*.5,0,0,.785);return i.g("gold",new $e(.28,3.2,8),0,15.6,0),i.stair(0,5.2,3.4,2.3,6),i.flag(-6.6,5.4,8.2),i.flag(6.6,5.4,8.2),i.out()},yung(){let i=new on;i.posts("wood",[-3,0,3],[-2.6,2.6],.2,2),i.b("wood",7.4,.25,6.4,0,2,0),i.b("wood",6.4,2.6,5.2,0,3.4,0),i.roof("thatch",8.6,7.8,2.9,0,4.6,0),i.stair(0,3,1.4,2,5);for(let t=0;t<5;t++)i.g("sack",Oe(.3,.5,7),-3.3+t*.62,.35,3.9,0,0,1.5708);for(let t=0;t<3;t++)i.g("sack",Oe(.3,.5,7),-3+t*.62,.85,3.9,0,0,1.5708);return i.flag(3.6,3.2,5.2),i.out()},fuek(){let i=new on;i.b("dirt",11.6,.16,11.6,0,.06,0),i.b("brick",10.6,.5,5.2,0,.25,-2.9),i.posts("wood",[-4.6,-1.55,1.55,4.6],[-5,-.8],.19,3.2,.5),i.b("wood",9.4,2.9,.18,0,1.95,-5),i.b("wood",.18,2.9,4.2,-4.7,1.95,-2.9),i.b("wood",.18,2.9,4.2,4.7,1.95,-2.9),i.roof("roof",7,11.4,2.9,0,3.6,-2.9,Math.PI/2,{});for(let t=0;t<4;t++){let e=-3.6+t*2.4;i.c("wood",.1,.1,1.9,e,.95,2.6,6),i.b("wood",1,.1,.1,e,1.45,2.6),i.g("thatch",pe(.24,8,6),e,1.95,2.6)}i.b("wood",2.6,.1,.1,-3.4,1.1,4.9);for(let t=0;t<6;t++)i.c("steel",.025,.025,2.1,-4.5+t*.42,1.05,4.85,5);return i.flag(5.2,4.8,6.4),i.out()},pom(){let i=new on;i.g("brick",Dt(3.3,3.9,4.2,8),0,2.1,0,0,.3927,0,1,.35),i.g("plas",Dt(3.65,3.45,.5,8),0,4.3,0,0,.3927,0,1,.35);for(let t=0;t<16;t++){let e=t/16*6.283;i.b("brick",.72,1,.4,Math.sin(e)*3.35,5,Math.cos(e)*3.35,{ry:e})}for(let t=0;t<4;t++){let e=t*1.5708+.785;i.g("steel",Kn([[.02,-.8],[.2,-.7],[.18,0],[.13,.8],[.17,.88],[.1,.88]],9),Math.sin(e)*2.9,4.95,Math.cos(e)*2.9,1.5,e,0)}return i.posts("wood",[-1.4,1.4],[-1.4,1.4],.12,2.6,4.4),i.roof("roof",4.4,4.4,1.7,0,6.9,0),i.flag(0,0,10.5),i.b("dark",1.1,1.8,.2,0,.95,3.62),i.out()},pha(){let i=new on;i.b("dirt",14.6,.14,11.6,0,.05,0);for(let t=0;t<26;t++){let e=t/26*52,n=14,s=11,r,o;e<n?(r=-n/2+e,o=-s/2):e<n+s?(r=n/2,o=-s/2+e-n):e<2*n+s?(r=n/2-(e-n-s),o=s/2):(r=-n/2,o=s/2-(e-2*n-s)),!(Math.abs(r)<1.7&&o>0)&&(i.c("wood",.2,.24,2.9,r,1.45,o,7),i.g("red",pe(.24,7,5),r,3,o))}return i.b("wood",14,.16,.16,0,1.7,-5.5),i.b("wood",.16,.16,11,-7,1.7,0),i.b("wood",.16,.16,11,7,1.7,0),i.posts("wood",[-4.6,-1.6,1.6,4.6],[-4.3,-.9],.2,3.9),i.roof("thatch",5.6,11.6,2.5,0,3.8,-2.6,Math.PI/2,{}),i.g("thatch",pe(1.1,9,6),5.1,.5,2.8,0,0,0,[1,.75,1]),i.g("thatch",pe(.8,9,6),3.8,.4,3.9,0,0,0,[1,.75,1]),i.b("wood",2.4,.5,.9,-4.6,.45,3.4),i.flag(-6.6,5,6.4),i.out()},uthu(){let i=new on;i.posts("wood",[-5,-1.7,1.7,5],[-5,0,5],.2,4.4,-1),i.b("wood",11.2,.2,11.2,0,.55,0),i.roof("thatch",9,11.6,3,0,3.5,0),i.g("wood",new Qr(.9,5,3,8),0,1.7,0,1.5708,0,0,[1,1,.6],.35);for(let t of[-2.5,0,2.5])i.b("wood",2.6,.7,.3,0,1,t);for(let t=0;t<4;t++)i.g("wood",Dt(.2,.2,5,7),-4+t*.5,.85+t%2*.32,-2,1.5708,0,0,1,.35);return i.flag(5.2,5.2,6.6),i.out()},lo(){let i=new on;i.b("brick",11.4,.5,8.4,0,.2,0),i.b("brick",5.4,3.4,6.6,-2.6,2.1,0),i.roof("roof",7.6,7.6,2.5,-2.6,3.8,0,0,{}),i.g("brick",Dt(.75,1.15,6.4,9),3.2,3.4,-1.8,0,0,0,1,.35),i.g("brick",Dt(1.7,2,2.1,10),3.2,1.4,-1.8,0,0,0,1,.35),i.g("fire",new Ra(.6,10),3.2,1.2,.16),i.posts("wood",[1,5.2],[1.2,3.8],.14,2.7,.4),i.b("thatch",5,.14,3.4,3.1,3.1,2.5,{rx:.1});for(let t=0;t<3;t++)i.g("steel",Kn([[.02,-.9],[.24,-.75],[.2,0],[.15,1],[.2,1.1],[.1,1.1]],10),1.6+t*1.1,.85,2.4,1.5708);return i.flag(-5.4,3.9,6.6),i.out()}},vh=(i,t)=>Kn(i,t),Mh={chedi(i,t,e,n){let s=(r,o,a,c=1)=>i.g(r,o,t,a*n,e,0,0,0,n*c,.3);i.b("brick",15*n,1.4*n,15*n,t,.5*n,e),i.b("brick",12*n,1.2*n,12*n,t,1.7*n,e),s("plas",vh([[5.4,0],[5.4,.5],[4.9,.7],[5,1.2],[4.5,1.4],[4.6,1.9],[4.2,2.1]],20),2.2),s("plas",vh([[4.3,0],[4.1,.8],[3.6,2.4],[3.1,3.8],[2.3,4.8],[1.6,5.2]],22),4.3),s("plas",new Oi(2.6,1.2,2.6),10),s("brick",Dt(.95,1.05,.8,12),11);for(let r=0;r<12;r++)s("plas",new Hi(1.05-r*.075,.17,5,14).rotateX(1.5708),11.6+r*.42);s("plas",new $e(.22,2.6,8),17.8)},prang(i,t,e,n){let s=(r,o,a)=>i.g(r,o,t,a*n,e,0,0,0,n,.3);for(let r=0;r<4;r++)i.b("brick",(14.5-r*2)*n,1.5*n,(14.5-r*2)*n,t,(.6+r*1.45)*n,e);i.b("plas",6.6*n,5*n,6.6*n,t,8.2*n,e);for(let[r,o]of[[0,1],[0,-1],[1,0],[-1,0]])i.b("plas",(r?1.4:3)*n,4*n,(o?1.4:3)*n,t+r*3.7*n,7.7*n,e+o*3.7*n),i.b("dark",(r?.2:1.3)*n,2.4*n,(o?.2:1.3)*n,t+r*4.42*n,7.1*n,e+o*4.42*n),i.g("brick",new $e(2.1,2.4,4),t+r*3.5*n,10.8*n,e+o*3.5*n,0,.785,0,n,.3);for(let r=0;r<9;r++){let o=3.7*Math.sqrt(1-Math.pow(r/9.6,2.1));s("plas",Dt(o*.94,o,1.18,12),11.2+r*1.22),s("brick",Dt(o*1.05,o*1.05,.22,12),11.8+r*1.22)}s("plas",pe(1.25,10,7),22),s("gold",new $e(.16,2.4,6),24.2);for(let r of[-1,1])for(let o of[-1,1])((c,l,h)=>i.g(c,l,t+r*6.1*n,h*n,e+o*6.1*n,0,0,0,n,.3))("plas",vh([[1.2,0],[1.1,.6],[.7,1.6],[.3,2.2],[.1,3.8],[.01,4]],10),1.4)},viharn(i,t,e,n){i.b("brick",17*n,1.4*n,11*n,t,.6*n,e);for(let s of[-1,1])for(let r=0;r<6;r++){let o=(3+(r*7+s*3+9)%5*.75)*n;i.c("plas",.5*n,.56*n,o,t+(-6.6+r*2.64)*n,1.2*n+o/2,e+s*3.1*n,9,.3)}i.b("brick",.9*n,6.2*n,9*n,t-7.6*n,4*n,e),i.b("brick",.9*n,3.4*n,9*n,t+7.6*n,2.8*n,e),i.b("dark",.95*n,2.4*n,1.5*n,t+7.62*n,2.4*n,e);for(let s of[-1,1])for(let r=0;r<5;r++)i.b("brick",2.2*n,(1.6+(r*5+s+7)%4*.7)*n,.7*n,t+(-5.4+r*2.7)*n,1.9*n,e+s*4.6*n)},san(i,t,e,n){for(let s=-1;s<=1;s++)Mh.chedi(i,t+s*13.2*n,e,n*.8);for(let s of[-.5,.5])i.b("brick",4.6*n,4*n,5*n,t+s*13.2*n,2*n,e),i.b("dark",1.4*n,2.4*n,5.1*n,t+s*13.2*n,1.8*n,e)}};var Xn=["#1f6fd1","#d8322a","#e2a51c","#2f9a4a","#8a45c0","#e0702a","#2aa6a6","#5a4a42"],Jf=["\u0E19\u0E49\u0E33\u0E40\u0E07\u0E34\u0E19","\u0E41\u0E14\u0E07","\u0E40\u0E2B\u0E25\u0E37\u0E2D\u0E07","\u0E40\u0E02\u0E35\u0E22\u0E27","\u0E21\u0E48\u0E27\u0E07","\u0E2A\u0E49\u0E21","\u0E1F\u0E49\u0E32\u0E17\u0E30\u0E40\u0E25","\u0E19\u0E49\u0E33\u0E15\u0E32\u0E25"],an=(i,t,e)=>Math.min(e,Math.max(t,i)),pn=(i,t,e)=>i+(t-i)*e,Wa=class{constructor(t,e){this.q=e;let n=this.R=new _a({canvas:t,antialias:e>0,powerPreference:"high-performance"});n.shadowMap.enabled=e>0,n.shadowMap.type=rh,n.toneMapping=oh,n.toneMappingExposure=1.02,Wf(e>1?8:e?4:1),this.S=new ds,this.cam=new Xe(38,1,1,900),this.cx=0,this.cz=0,this.zm=78,this.yaw=0,this.U={fow:{value:null},t:{value:0},wl:{value:0},nite:{value:0}},this.tm=0,this.ghost=[],this.shots=[],this.look={},this.dpr=Math.min(devicePixelRatio||1,e>1?2:e?1.6:1.15),this.sz()}sz(){let t=innerWidth,e=innerHeight;this.R.setPixelRatio(this.dpr),this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=t<e?46:36,this.cam.updateProjectionMatrix()}fow(t,e){let n=this.U,s=t.onBeforeCompile;return t.onBeforeCompile=(r,o)=>{e&&e(r),r.uniforms.tFow=n.fow,r.uniforms.uT=n.t,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vFw;`).replace("#include <fog_vertex>",`#include <fog_vertex>
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
q=modelMatrix*q;vFw=q.xz/${384 .toFixed(1)}+.5;}`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFw;uniform sampler2D tFow;`).replace("#include <dithering_fragment>",`float fw=texture2D(tFow,vFw).r;vec2 eg=abs(vFw-.5);fw*=1.-smoothstep(.485,.5,max(eg.x,eg.y));vec3 g0=gl_FragColor.rgb;float lm=dot(g0,vec3(.3,.55,.15));gl_FragColor.rgb=mix(mix(vec3(lm),g0,.45)*vec3(.3,.34,.4)*smoothstep(0.,.45,fw+.12),g0,smoothstep(.45,1.,fw));
#include <dithering_fragment>`)},t.customProgramCacheKey=()=>(e?e.k:"p")+"fw",t}load(t,e){let n=this.S;this.M=t;let s=new Set([...Object.values(this.ug||{}),...Object.values(this.bg||{}).flatMap(l=>Object.values(l))]),r=new Set([...Object.values(this.mt||{}),this.clo]);for(let l of[...n.children])n.remove(l),l.geometry&&!s.has(l.geometry)&&l.geometry.dispose(),l.isInstancedMesh&&l.dispose(),l.customDepthMaterial&&l.customDepthMaterial.dispose(),l.material&&!r.has(l.material)&&l.material.dispose&&l.material.dispose(),l.shadow&&l.shadow.map&&(l.shadow.map.dispose(),l.shadow.map=null);this.ft&&this.ft.dispose(),this.htx&&this.htx.dispose(),this.r2=null;let o=this.q;if(!this.tx){this.tx={};for(let l of["grass","dirt","mud","brick","plaster","wood","roof","thatch","cloth","hide"])this.tx[l]=Xf[l]();this.wv=qf(),this.pf=Yf()}let a=this.tx;if(n.background=new Pt("#0a0e0b"),n.fog=new va("#0a0e0b",260,520),!this.env){let l=new ds,h=new Me(new Vi(50,24,12),new dn({side:tn,vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 v;void main(){float h=normalize(v).y;vec3 c=mix(vec3(.95,.86,.7),vec3(.36,.55,.86),smoothstep(-.02,.6,h));c=mix(c,vec3(.24,.22,.14),smoothstep(.02,-.25,h));gl_FragColor=vec4(c*1.15,1.);}"}));l.add(h);let u=new hr(this.R);this.env=u.fromScene(l,.02).texture,u.dispose()}n.environment=this.env,n.environmentIntensity=.62;let c=this.sun=new dr("#ffe2b4",3.3);c.castShadow=o>0,c.shadow.mapSize.setScalar(o>1?2048:1024),c.shadow.bias=-6e-4,c.shadow.normalBias=.25,this.sd=new U(-.58,.72,-.42).normalize(),n.add(c,c.target,this.hemi=new La("#c9dcf0","#8a7a52",.5)),this.fd=new Uint8Array(re*re*4),this.fs=new Float32Array(re*re),this.ft=new ps(this.fd,re,re),this.ft.magFilter=this.ft.minFilter=yn,this.U.fow.value=this.ft,this.terrain(),this.water(),this.plants(),this.ruins(),this.units(),this.blds(),this.fx(),this.flags(),this.sel()}terrain(){let t=this.M,e=this.q?256:192,n=new bn(384,384,e,e).rotateX(-Math.PI/2),s=n.attributes.position,r=new Float32Array(s.count*4),o=t.V,a=(f,p,x)=>{let g=an((p+192)/3,0,128-.001),m=an((x+192)/3,0,128-.001),b=g|0,y=m|0,_=y*o+b,I=g-b,C=m-y;return pn(pn(f[_],f[_+1],I),pn(f[_+o],f[_+o+1],I),C)};this.sm=a;for(let f=0;f<s.count;f++){let p=s.getX(f),x=s.getZ(f),g=De(t,p,x),m=a(t.padi,p,x);s.setY(f,g+(Ye(p/40+9,x/40+9,8,3,2)-.5)*.35*(1-m)),r[f*4]=m,r[f*4+1]=a(t.road,p,x),r[f*4+2]=g,r[f*4+3]=Ye(p/90+5,x/90+5,8,4,6)}n.computeVertexNormals(),n.setAttribute("aW",new de(r,4));let c=this.tx,l=this.U,h=new sn({map:c.grass.map,normalMap:c.grass.normalMap,normalScale:new gt(.9,.9),roughness:.95,metalness:0,envMapIntensity:.6}),u=f=>{Object.assign(f.uniforms,{tD:{value:c.dirt.map},tM:{value:c.mud.map},tDn:{value:c.dirt.normalMap},uW:l.wl}),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aW;varying vec4 vW;varying vec3 vP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=aW;vP=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vW;varying vec3 vP;uniform sampler2D tD,tM,tDn;uniform float uW;vec3 wg;`).replace("#include <map_fragment>",`vec2 w=vP.xz;float n1=texture2D(tD,w*.021).r,n2=texture2D(map,w*.013+.3).g;vec3 g=texture2D(map,w*.115).rgb*mix(vec3(.72,.86,.62),vec3(1.32,1.16,.86),smoothstep(.12,.42,texture2D(map,w*.031).g*.9+vW.a*.25-.1));vec3 d=texture2D(tD,w*.13).rgb,u=texture2D(tM,w*.1).rgb;
   float hf=vW.a+(n1-.3)*.9;g=mix(g,d*.95,smoothstep(.62,.86,hf)*.7);
   /* \u0E41\u0E1B\u0E25\u0E07\u0E19\u0E32: \u0E04\u0E31\u0E19\u0E19\u0E32\u0E15\u0E31\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E0A\u0E48\u0E2D\u0E07 */vec2 fr=w*mat2(.956,.292,-.292,.956)/vec2(11.,15.);vec2 fc=abs(fract(fr+vec2(floor(fr.y)*.37,0.))-.5);float bund=smoothstep(.455,.475,max(fc.x,fc.y));float id=fract(sin(dot(floor(fr+vec2(floor(fr.y)*.37,0.)),vec2(12.9,78.2)))*437.5);vec3 pd=mix(mix(u*vec3(.8,.86,.62),texture2D(map,w*.2).rgb*vec3(1.1,1.35,.55),.35+id*.5),g*.9+d*.14,bund);float pk=smoothstep(.45,.7,vW.r);vec3 c=mix(g,pd,pk);
   float rd=smoothstep(.25,.62,vW.g+(n1-.35)*.6);c=mix(c,d*vec3(1.12,.98,.84),rd);
   float sh=smoothstep(.75,-.15,vW.b+(n1-.35)*.5);c=mix(c,mix(d*vec3(.92,.9,.8),u,smoothstep(.3,-.6,vW.b)),sh);
   float wet=smoothstep(uW+.42,uW+.02,vW.b+(n1-.35)*.25);c*=1.-wet*.42;wg=vec3(max(rd,sh),wet,pk*(1.-bund));diffuseColor.rgb*=c*1.18;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(.96,.42,wg.y);").replace("#include <normal_fragment_maps>","vec3 nA=texture2D(normalMap,vP.xz*.115).xyz*2.-1.,nB=texture2D(tDn,vP.xz*.13).xyz*2.-1.;vec3 nT=mix(nA,nB,wg.x);nT.xy*=.8*(1.-wg.y*.6);vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);normal=normalize(normal+(viewMatrix*vec4(nT.x,0.,-nT.y,0.)).xyz*.75);")};u.k="ter",this.fow(h,u);let d=new Me(n,h);d.receiveShadow=!0,this.S.add(d),this.ter=d}water(){let t=this.M,e=t.V,n=new Float32Array(e*e);n.set(t.h);let s=new ps(n,e,e,pr,Cn);s.needsUpdate=!0;let r=s;if(!this.R.extensions.has("OES_texture_float_linear")){let c=new Uint16Array(e*e);for(let l=0;l<n.length;l++)c[l]=Df.toHalfFloat(n[l]);r=new ps(c,e,e,pr,Ms),r.needsUpdate=!0}r.magFilter=r.minFilter=yn,this.htx=r;let o=this.wm=new dn({transparent:!0,depthWrite:!1,uniforms:{tH:{value:r},tN:{value:this.wv},tFow:this.U.fow,uT:this.U.t,uW:this.U.wl,uS:{value:this.sd},uD:this.U.nite,fC:{value:this.S.fog.color}},vertexShader:"varying vec3 p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec3 p;uniform sampler2D tH,tN,tFow;uniform float uT,uW,uD;uniform vec3 uS,fC;void main(){vec2 u=(p.xz/${3 .toFixed(1)}+${(128/2).toFixed(1)}+.5)/${e.toFixed(1)};float h=texture2D(tH,u).r,d=uW-h;if(d<-.05)discard;
   vec3 a=texture2D(tN,p.xz*.043+vec2(uT*.011,uT*.02)).xyz*2.-1.,b=texture2D(tN,p.xz*.091-vec2(uT*.023,uT*-.013)).xyz*2.-1.,c=texture2D(tN,p.xz*.011+vec2(uT*.004)).xyz*2.-1.;float ch=smoothstep(0.,1.6,d);vec3 n=normalize(vec3((a.xy*.5+b.xy*.42+c.xy*.4)*mix(.16,.34,ch),1.)).xzy;
   vec3 v=normalize(cameraPosition-p);float f=.03+.97*pow(1.-max(dot(n,v),0.),4.2);vec3 r=reflect(-v,n);vec3 sk=mix(vec3(.78,.76,.66),vec3(.26,.38,.5),smoothstep(0.,.75,r.y))*mix(1.,.62,uD);
   vec3 deep=vec3(.092,.098,.05),sha=vec3(.21,.18,.095);vec3 col=mix(sha,deep,smoothstep(.1,3.,d))*mix(1.,.7,uD);col*=.85+.3*a.x*b.y+.12;col=mix(col,sk,clamp(f*1.05+.045,0.,1.));float s=pow(max(dot(r,uS),0.),190.)*1.5+pow(max(dot(r,uS),0.),22.)*.16;col+=vec3(1.,.86,.6)*s*(1.-uD);
   float w=sin(d*17.-uT*1.6+a.x*3.)*.5+.5;float gr=clamp(length(vec2(dFdx(h),dFdy(h)))/max(length(vec2(dFdx(p.x),dFdy(p.z))),1e-4)*1.6-.15,0.,1.);float fo=smoothstep(.26,.02,d)*(.35+.65*w)*smoothstep(-.05,.03,d)*gr;col=mix(col,vec3(.74,.71,.6),fo*.4);float al=smoothstep(-.03,.16,d)*mix(.72,.96,smoothstep(.05,1.1,d));
   vec2 q=p.xz/${384 .toFixed(1)}+.5;float fw=texture2D(tFow,q).r;vec2 eg=abs(q-.5);fw*=1.-smoothstep(.485,.5,max(eg.x,eg.y));float lm=dot(col,vec3(.3,.55,.15));col=mix(mix(vec3(lm),col,.45)*vec3(.3,.34,.4)*smoothstep(0.,.45,fw+.12),col,smoothstep(.45,1.,fw));
   col=mix(col,fC,smoothstep(260.,520.,distance(cameraPosition,p)));gl_FragColor=vec4(col,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),a=new Me(new bn(384,384).rotateX(-Math.PI/2),o);a.renderOrder=2,this.wt=a,this.S.add(a)}inst(t,e,n,s=1){let r=new ya(t,e,n);return r.castShadow=!!(s&1)&&this.q>0,r.receiveShadow=!0,r.frustumCulled=!1,r.count=0,this.S.add(r),r}leafM(t,e,n=1){let s=new sn({map:(this.lt=this.lt||{})[t]||(this.lt[t]=$f(t)),alphaTest:.42,side:ze,roughness:n,envMapIntensity:.7}),r=o=>{o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3(position.x*.6,abs(position.y)*.25+1.,position.z*.6));").replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 w=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;float a=sin(uT*1.5+w.x*.21+w.z*.17)+.5*sin(uT*3.7+w.x*.7);transformed.x+=a*${e.toFixed(3)}*position.y;transformed.z+=a*${(e*.6).toFixed(3)}*position.y;}`),o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize(vNormal);`)};return r.k="lf"+e,this.fow(s,r)}plants(){let t=this.M,e=this.q,n=new Qt,s=new Hn,r=new U(0,1,0),o=new U,a=new U,c=new Pt,l=this.tx,h=this.bark=this.fow(new sn({map:l.wood.map,normalMap:l.wood.normalMap,roughness:.95,color:"#b9a58c"})),u=(L,D,G,B,j,H,ot,lt=0)=>Z(new bn(L,D),G,B,j,H,ot,lt),d=Math.random,f=[[],[],[]];for(let L of t.trees){let D=L[2]<.34?0:L[2]<.8?1:2;f[D].push(L)}let p=[],x=[];for(let L=0;L<5;L++)p.push(Z(Dt(.2-.012*L,.23-.012*L,1.9,7),Math.sin(L*.5)*.12,.9+L*1.85,0));for(let L=0;L<13;L++){let D=L/13*6.283*2.4,G=.95-L*.13,B=new bn(2.1,3.6,1,3);B.translate(0,1.8,0);let j=B.attributes.position;for(let H=0;H<j.count;H++){let ot=j.getY(H);j.setZ(H,-ot*ot*.09)}B.rotateX(1.57-G),B.rotateY(D),B.translate(0,10,0),x.push(B)}let g=[Z(Dt(.3,.52,3.4,8),0,1.6,0)];for(let L=0;L<4;L++){let D=L*1.57+.4;g.push(Z(Dt(.12,.22,2.8,6),Math.sin(D)*.9,4,Math.cos(D)*.9,Math.cos(D)*.65,0,-Math.sin(D)*.65))}let m=[],b=[[0,6.6,0,2.1],[1.7,5.3,.5,1.7],[-1.6,5.4,.7,1.75],[.3,5.2,-1.8,1.7],[-.4,5.1,1.9,1.6],[.9,6.4,-1,1.5],[-1,6.5,-.6,1.5]];for(let[L,D,G,B]of b)for(let j=0;j<(e?4:3);j++)m.push(u(B*2.3,B*2.1,L+(d()-.5)*.5,D+(d()-.5)*.6,G+(d()-.5)*.5,(d()-.5)*1.5-(j===3?1.4:0),j*.8+d()));let y=[],_=[];for(let L=0;L<9;L++){let D=L*2.4,G=.25+L*.09,B=Math.sin(D)*G,j=Math.cos(D)*G,H=6.2+L%3*1;y.push(Z(Dt(.045,.07,H,5),B*1.7,H/2,j*1.7,Math.cos(D)*.14,0,-Math.sin(D)*.14)),_.push(u(2.1,2.4,B*3.4,H*.94,j*3.4,-.4,D),u(2,2,B*2.6,H*.68,j*2.6,-.3,D+1.3),u(1.7,1.7,B*2,H*.45,j*2,0,D+2))}let I=(L,D,G,B,j,H)=>{let ot=this.inst(_i(L),h,B.length),lt=this.inst(_i(D),G,B.length);B.forEach((xt,Bt)=>{let se=j*(.8+xt[3]*.5);s.setFromAxisAngle(r,xt[3]*40),n.compose(o.set(xt[0],De(t,xt[0],xt[1])-.1,xt[1]),s,a.set(se,se*(.9+xt[2]*.25),se)),ot.setMatrixAt(Bt,n),lt.setMatrixAt(Bt,n),c.setHSL(H+xt[3]*.04,.25,.78+xt[3]*.2),lt.setColorAt(Bt,c)}),ot.count=lt.count=B.length};I(p,x,this.leafM("palm",.006),f[0],1,.17),I(g,m,this.leafM("tree",.008),f[1],1.05,.19),I(y,_,this.leafM("bam",.014),f[2],1.05,.16);let C=[],P=e>1?1.3:e?1.55:2.6;for(let L=-186;L<186;L+=P)for(let D=-186;D<186;D+=P){let G=D+(d()-.5)*P*.7,B=L+(d()-.5)*P*.7;if(this.sm(t.padi,G,B)<.56||De(t,G,B)<.6)continue;let j=(G*.956+B*-.292)/11,H=(G*.292+B*.956)/15,ot=H,lt=j+Math.floor(H)*.37;if(Math.max(Math.abs(lt-Math.floor(lt)-.5),Math.abs(ot-Math.floor(ot)-.5))>.44)continue;let xt=Math.sin(Math.floor(lt)*12.9+Math.floor(ot)*78.2)*437.5;xt-Math.floor(xt)<.22||C.push([G,B,xt-Math.floor(xt)])}let T=_i([0,1,2,3,4].map(L=>{let D=new bn(1.25,1.25);return D.translate(0,.6,0),D.rotateX(.62),D.translate(0,0,.12),D.rotateY(L*1.2566),D})),M=this.inst(T,this.leafM("rice",.05),C.length,0);C.forEach((L,D)=>{s.setFromAxisAngle(r,d()*6);let G=(.62+L[2]*.35)*(.45+P*.36);n.compose(o.set(L[0],De(t,L[0],L[1])-.05,L[1]),s,a.set(G,.75+L[2]*.4,G)),M.setMatrixAt(D,n),c.setHSL(.2-L[2]*.06,.3,.42+d()*.2),M.setColorAt(D,c)}),M.count=C.length,this.rice=M;let v=[],E=t.V;for(let L=0;L<(e>1?5200:e?3e3:900);L++){let D=(d()-.5)*372,G=(d()-.5)*372,B=De(t,D,G);B<.25||B>3.6||this.sm(t.road,D,G)>.05||this.sm(t.padi,D,G)>.4||v.push([D,G,B])}let N=this.inst(_i([0,1,2].map(L=>{let D=new bn(1,.9);return D.translate(0,.42,0),D.rotateX(.6),D.rotateY(L*2.094),D})),this.leafM("rice",.06),v.length,0);v.forEach((L,D)=>{s.setFromAxisAngle(r,d()*6);let G=.6+d()*.8;n.compose(o.set(L[0],L[2]-.05,L[1]),s,a.set(G,G*.8,G)),N.setMatrixAt(D,n),c.setHSL(.22+d()*.05,.38,.42+d()*.2),N.setColorAt(D,c)}),N.count=v.length}mats(){if(this.mt)return this.mt;let t=this.tx,e=s=>this.fow(new sn({roughness:.9,envMapIntensity:.8,...s})),n=(s,r)=>e({map:t[s].map,normalMap:t[s].normalMap,side:ze,...r});return this.mt={brick:n("brick"),plas:n("plaster"),wood:n("wood"),roof:n("roof",{roughness:.7}),thatch:n("thatch"),dirt:n("dirt"),red:n("wood",{color:"#c8543c"}),gold:e({color:"#d9a440",roughness:.34,metalness:.82}),steel:e({color:"#5c574c",roughness:.45,metalness:.75}),sack:e({map:t.cloth.map,color:"#c9ad78"}),dark:e({color:"#17110d"}),fire:e({color:"#ff7a20",emissive:"#ff5a10",emissiveIntensity:2.4}),cloth:null}}ruins(){let t=this.M,e=new on,n=this.mats();for(let r of t.ruins){let o=new on;Mh[r[0]](o,0,0,r[3]);let a=De(t,r[1],r[2]);for(let c in o.m)for(let l of o.m[c])l.translate(r[1],a-.1,r[2]),(e.m[c]=e.m[c]||[]).push(l)}if(t.wall){let r=t.wall,o=0;for(let a=1;a<r.length;a++){let c=r[a-1],l=r[a],h=l[0]-c[0],u=l[1]-c[1],d=Math.hypot(h,u),f=Math.max(1,Math.round(d/2.4)),p=Math.atan2(h,u);for(let x=0;x<f;x++){let g=(x+.5)/f,m=c[0]+h*g,b=c[1]+u*g;if(t.gates.some(_=>Math.hypot(_[0]-m,_[1]-b)<7.4))continue;let y=De(t,m,b);e.b("brick",2.2,5.4,d/f+.08,m,y+1.6,b,{ry:p}),e.b("plas",2.6,.3,d/f+.08,m,y+4.35,b,{ry:p}),o++;for(let _ of[-1,1]){let I=m+Math.cos(p)*_*.95,C=b-Math.sin(p)*_*.95;e.b("brick",.36,.95,d/f*.62,I,y+4.95,C,{ry:p}),e.g("plas",Dt(.001,d/f*.36,.5,4),I,y+5.65,C,0,p+.785,0,[.35,1,1])}}}for(let a of t.gates){let c=1e9,l=0;for(let u=1;u<r.length;u++){let d=Ki(a[0],a[1],[r[u-1],r[u]]);d<c&&(c=d,l=Math.atan2(r[u][0]-r[u-1][0],r[u][1]-r[u-1][1]))}let h=De(t,a[0],a[1]);for(let u of[-1,1]){let d=a[0]+Math.sin(l)*u*7,f=a[1]+Math.cos(l)*u*7;e.b("brick",3.6,8,3.2,d,h+3,f,{ry:l}),e.b("plas",4,.4,3.6,d,h+7.1,f,{ry:l}),e.roof("roof",4.4,4.6,2,d,h+7.3,f,l)}e.b("wood",2,.7,12,a[0],h+7.4,a[1],{ry:l})}}for(let r of t.bridges){let a=r.l+3,c=l=>1.7+Math.sin(l*Math.PI)*1.5;for(let l=0;l<14;l++){let h=(l+.5)/14,u=(h-.5)*a,d=c(h)+.3,f=Math.atan2(c((l+1)/14)-c(l/14),a/14),p=r.d?r.x:r.x+u,x=r.d?r.z+u:r.z;e.b("wood",r.d?7.6:a/14+.12,.26,r.d?a/14+.12:7.6,p,d,x,r.d?{rx:-f}:{rz:f});for(let g of[-1,1]){let m=r.d?p+g*3.6:p,b=r.d?x:x+g*3.6;e.c("red",.09,.09,1.1,m,d+.6,b,5),e.b("red",r.d?.1:a/14+.1,.1,r.d?a/14+.1:.1,m,d+1.12,b,r.d?{rx:-f}:{rz:f}),l%3===1&&e.c("wood",.24,.28,7,m,d-3.5,b,7)}}}let s=e.out();for(let r in s){let o=new Me(s[r],n[r]);o.castShadow=this.q>0,o.receiveShadow=!0,this.S.add(o)}}gy(t,e,n){let s=this.M,r=De(s,t,e);for(let o of s.bridges){let a=o.d?e-o.z:t-o.x,c=o.d?t-o.x:e-o.z;if(!n&&Math.abs(c)<4.4&&Math.abs(a)<o.l/2+1.5)return Math.max(r,1.95+Math.sin((a/(o.l+3)+.5)*Math.PI)*1.5)}return n?Math.max(r+.15,this.U.wl.value-.05):r}rig(t){let e=this.U;return s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aJ;attribute vec3 aP;attribute vec4 iA;varying float vTm;uniform float uK;
   vec3 rX(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);}vec3 rY(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);}vec3 rZ(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
   void jn(inout vec3 p,inout vec3 n){float j=aJ.x,f=aJ.y,ph=iA.x,mv=iA.y,at=iA.z;if(j<.5)return;vec3 q=p-aP;if(j<1.5){if(aJ.z>.5){vec3 kn=vec3(0.,-uK,0.);float a=max(0.,sin(ph+f+1.3))*.95*mv;q=rX(q-kn,a)+kn;n=rX(n,a);}float a=-sin(ph+f)*.52*mv;q=rX(q,a);n=rX(n,a);}
    else if(j<2.5){float k=at>0.?(at>.6?mix(0.,-2.1,(1.-at)/.4):mix(.75,-2.1,smoothstep(0.,.6,at)))*(at>.6?1.:smoothstep(0.,.18,at)):sin(ph)*.3*mv;q=rX(q,k);n=rX(n,k);}else if(j<3.5){float a=-sin(ph)*.28*mv-(at>0.?.25:0.);q=rX(q,a);n=rX(n,a);}
    else if(j<4.5){float a=(sin(ph*.5+f*2.)*.12-at*.95)*(.3+f);float b=sin(ph*.33)*.12*f;q=rZ(rX(q,a),b);n=rZ(rX(n,a),b);}else if(j<5.5){float a=f*(.15+.28*sin(uT*2.2+ph*.2));q=rY(q,a);n=rY(n,a);}else if(j<6.5){float a=ph*.62;q=rX(q,a);n=rX(n,a);}
    else if(j<7.5){float a=sin(ph*.6)*.5*mv;q=rY(q,-f*a);q=rZ(q,f*max(0.,cos(ph*.6))*.32*mv);n=rY(n,-f*a);}else if(j<8.5){float a=sin(ph*2.)*.05*mv+sin(uT*1.1+ph)*.03;q=rX(q,a);n=rX(n,a);}else{float a=sin(uT*2.6+ph)*.35;q=rZ(q,a);n=rZ(n,a);}p=q+aP;}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=normal;vec3 tp=position;jn(tp,objectNormal);").replace("#include <begin_vertex>","vec3 transformed=tp;transformed.y+=abs(sin(iA.x))*.06*iA.y;").replace("#include <color_vertex>",`vColor=color;
#ifdef USE_INSTANCING_COLOR
vColor=mix(color,instanceColor*(color.r*.55+.5),aJ.w);
#endif
vColor*=1.+iA.w;`)}}units(){this.um={};let t=this.tx,e=this.q>1?200:160,n={dab:.42,hok:.42,tha:.42,mo:.42,ma:.46,chang:.86,puen:.42,ruea:.42,kw:.33},s={ma:1.3,chang:1.14,puen:1.3,ruea:1.08,kw:1.2};this.uK={};for(let r in bt){this.ug||(this.ug={});let o=this.ug[r]||(this.ug[r]=oo[r]()),a=o.clone(),c=r==="chang";a.setAttribute("iA",new ms(new Float32Array(e*4),4).setUsage(za));let l=this.rig(),h={value:n[r]*(s[r]||1.36)},u=x=>{l(x),x.uniforms.uK=h,x.uniforms.uT=this.U.t,x.vertexShader=`uniform float uT;
`+x.vertexShader};u.k="rig";let d=this.fow(new sn({vertexColors:!0,map:c?t.hide.map:null,normalMap:null,roughness:.82,side:ze,envMapIntensity:.8}),u);c&&d.map.repeat.set(1,1);let f=this.inst(a,d,e);f.instanceMatrix.setUsage(za);let p=new Yr({depthPacking:dh,side:ze});p.onBeforeCompile=x=>{x.uniforms.uK=h,x.uniforms.uT=this.U.t;let g={vertexShader:x.vertexShader};x.vertexShader=`uniform float uT;
`+x.vertexShader;let m={vertexShader:`#include <common>
`,uniforms:{}};l(m),x.vertexShader=x.vertexShader.replace("#include <common>",m.vertexShader).replace("#include <begin_vertex>","vec3 transformed=position,nn=vec3(0.,1.,0.);jn(transformed,nn);")},p.customProgramCacheKey=()=>"rigd",f.customDepthMaterial=p,f.setColorAt(0,new Pt),f.instanceColor.setUsage(za),this.um[r]=f}}blds(){this.bm={};let t=this.mats();if(!this.bg){this.bg={};for(let n in yh)this.bg[n]=yh[n]()}for(let n in this.bg){this.bm[n]=[];for(let s in this.bg[n]){let r=t[s];s==="cloth"&&(r=this.clo||(this.clo=this.clothM()));let o=this.inst(this.bg[n][s],r,n==="hq"?8:36);s==="cloth"&&o.setColorAt(0,new Pt),this.bm[n].push(o)}}let e=new on;for(let n of[-1,0,1])for(let s of[-1,1])e.c("wood",.02,.02,1.3,n*.52,.65,s*.52,5),e.c("wood",.02,.02,1.3,s*.52,.65,n*.52,5);for(let n of[.35,.75,1.1])for(let s of[-1,1])e.b("wood",1.1,.03,.03,0,n,s*.52),e.b("wood",.03,.03,1.1,s*.52,n,0);this.sca=this.inst(e.out().wood,t.wood,20)}clothM(){let t=new sn({map:this.tx.cloth.map,side:ze,roughness:.85}),e=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`)};return e.k="clo",this.fow(t,e)}flags(){let t=this.M,e=t.pts.length,n=new on;n.c("wood",.1,.14,8,0,4,0,7),n.g("gold",pe(.24,8,6),0,8.1,0),n.g("brick",Dt(1.5,1.9,.6,8),0,.25,0,0,0,0,1,.35);let s=n.out(),r=this.mats(),o=new Qt;for(let d in s){let f=this.inst(s[d],r[d],e);t.pts.forEach((p,x)=>f.setMatrixAt(x,o.makeTranslation(p[0],De(t,p[0],p[1]),p[1]))),f.count=e}let a=new bn(3.4,2,12,4).translate(1.7,0,0),c=new sn({side:ze,map:this.tx.cloth.map,roughness:.85}),l=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*2.1-uT*5.+instanceMatrix[3].x)*.24*position.x*.5;transformed.y-=position.x*.09;`)};l.k="flg",this.fl=this.inst(a,this.fow(c,l),e),this.fl.setColorAt(0,new Pt),this.fl.count=e;let h=new on;for(let d of t.pts){let f=De(t,d[0],d[1]),p=(x,g,m,b,y,..._)=>h.g(x,g,d[0]+m,f+b,d[1]+y,..._);if(d[2]!=="mai")for(let x=0;x<3;x++)p("thatch",pe(1.3,10,7),3.4+x*.6,.5,-2.6+x*2.3,0,0,0,[1,1.25,1]);if(d[2]!=="na")for(let x=0;x<7;x++)p("wood",Dt(.24,.27,4.4,8),-4.2+x%4*.52+(x>3?.26:0),.25+(x>3?.45:0),1.2,1.5708,0,0,1,.35)}let u=h.out();for(let d in u){let f=new Me(u[d],r[d]);f.castShadow=this.q>0,f.receiveShadow=!0,this.S.add(f)}}sel(){let t=new so(.86,1,28).rotateX(-Math.PI/2),e=new ki({transparent:!0,opacity:.95,depthTest:!1,depthWrite:!1});this.ring=this.inst(t,e,240,0),this.ring.receiveShadow=!1,this.ring.renderOrder=3,this.ring.setColorAt(0,new Pt);let n=new Me(new bn(1,1).rotateX(-Math.PI/2),new ki({color:"#4dff88",transparent:!0,opacity:.38,depthTest:!1}));n.visible=!1,n.renderOrder=4,this.plot=n,this.S.add(n),this.mk=[];for(let s=0;s<3;s++){let r=new Me(new so(.8,1,24).rotateX(-Math.PI/2),new ki({transparent:!0,depthTest:!1}));r.visible=!1,r.renderOrder=4,this.S.add(r),this.mk.push(r)}}mark(t,e,n="#5dff9a"){let s=this.mk.sort((r,o)=>(r.userData.t||0)-(o.userData.t||0))[0];s.position.set(t,this.gy(t,e)+.4,e),s.material.color.set(n),s.userData.t=this.tm,s.visible=!0}fx(){let t=this.pn=this.q>1?700:this.q?460:220,e=new _e;this.pp=new Float32Array(t*3),this.pa=new Float32Array(t*4),this.pc=new Float32Array(t*3),e.setAttribute("position",new de(this.pp,3)),e.setAttribute("a",new de(this.pa,4)),e.setAttribute("c",new de(this.pc,3)),this.P=Array.from({length:t},()=>({l:0})),this.pi=0;let n=new dn({transparent:!0,depthWrite:!1,uniforms:{t:{value:this.pf},h:{value:600}},vertexShader:"attribute vec4 a;attribute vec3 c;varying vec4 v;varying vec3 k;uniform float h;void main(){v=a;k=c;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=a.x*h/-p.z;}",fragmentShader:`uniform sampler2D t;varying vec4 v;varying vec3 k;void main(){vec2 u=gl_PointCoord-.5;float c=cos(v.z),s=sin(v.z);u=mat2(c,-s,s,c)*u+.5;float a=v.w>.5?smoothstep(.5,.0,length(gl_PointCoord-.5)):texture2D(t,u).a;gl_FragColor=vec4(k,a*v.y);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});this.pm=new wa(e,n),this.pm.frustumCulled=!1,this.pm.renderOrder=5,this.S.add(this.pm),this.arr=this.inst(Z(_i([_r(Dt(.03,.03,1.5,4)),_r(Z(new $e(.07,.3,4),0,.85,0)),_r(Z(Re(.02,.3,.16),0,-.65,0))]),0,0,0,1.5708),new sn({color:"#e9dcc0",roughness:.8}),90,0),this.bal=this.inst(new Vi(.24,8,6),new sn({color:"#17130f",roughness:.5,metalness:.5}),30,0);let s=600,r=new Float32Array(s*6),o=new _e;for(let a=0;a<s;a++){let c=(Math.random()-.5)*120,l=Math.random()*60,h=(Math.random()-.5)*120;r.set([c,l,h,c+.25,l+1.7,h],a*6)}o.setAttribute("position",new de(r,3)),this.rain=new Sa(o,new Zr({color:"#cfe0ea",transparent:!0,opacity:0})),this.rain.frustumCulled=!1,this.S.add(this.rain)}pt(t,e,n,s,r,o,a,c,l,h,u,d,f,p=0){let x=this.P[this.pi=(this.pi+1)%this.pn];x.x=t,x.y=e,x.z=n,x.vx=s,x.vy=r,x.vz=o,x.s=a,x.gs=c,x.l=x.L=l,x.r=h,x.g=u,x.b=d,x.al=f,x.w=p,x.a=Math.random()*6}smoke(t,e,n,s,r,o=[.72,.68,.6],a=1){for(let c=0;c<s;c++)this.pt(t+(Math.random()-.5)*r,e+Math.random()*r*.4,n+(Math.random()-.5)*r,(Math.random()-.5)*2.4*a,.6+Math.random()*1.3*a,(Math.random()-.5)*2.4*a,r*.55,r*.9,1+Math.random()*1.1,o[0],o[1],o[2],.6)}spark(t,e,n,s,r=1){for(let o=0;o<s;o++)this.pt(t,e,n,(Math.random()-.5)*7*r,Math.random()*5*r,(Math.random()-.5)*7*r,.5*r,-.3,.25+Math.random()*.3,1.6,.9,.3,1,1)}vsee(t,e){let n=an((e+192)/384*re|0,0,re-1)*re+an((t+192)/384*re|0,0,re-1);return this.fs[n]>.7}event(t,e,n){if(t.e==="sh"){if(!this.vsee(t.x,t.z)&&!this.vsee(t.gx,t.gz))return;let s=bt[t.k]||kt[t.k],r=kt[t.k]&&!bt[t.k];if(t.k==="tha"){let o=this.gy(t.x,t.z)+1.9;this.shots.push({k:0,x:t.x,y:o,z:t.z,X:t.gx,Z:t.gz,Y:this.gy(t.gx,t.gz)+1.2,t:0,d:Math.max(.12,Math.hypot(t.gx-t.x,t.gz-t.z)/34)})}else if(s.ar==="bal"||r){let o=Math.hypot(t.gx-t.x,t.gz-t.z)||1,a=(t.gx-t.x)/o,c=(t.gz-t.z)/o,l=this.gy(t.x,t.z,t.k==="ruea")+(r?5:1.6),h=r?3.4:t.k==="ruea"?4:1.7,u=t.x+a*h,d=t.z+c*h;this.shots.push({k:1,x:u,y:l,z:d,X:t.gx,Z:t.gz,Y:this.gy(t.gx,t.gz,1)+.8,t:0,d:Math.max(.15,o/42)}),this.spark(u,l,d,7,.9);for(let f=0;f<9;f++)this.pt(u,l,d,a*(3+Math.random()*7)+(Math.random()-.5)*2,Math.random()*1.6,c*(3+Math.random()*7)+(Math.random()-.5)*2,1.1,2.4,1+Math.random()*1.2,.86,.83,.76,.7)}else t.k!=="mo"&&(this.pt(t.gx+(Math.random()-.5),this.gy(t.gx,t.gz)+1.6,t.gz,0,1,0,.7,1,.35,.8,.7,.5,.5),t.k==="chang"&&this.smoke(t.gx,this.gy(t.gx,t.gz)+.4,t.gz,5,1.8))}else if(t.e==="bm"){if(!this.vsee(t.x,t.z))return;let s=De(this.M,t.x,t.z)<this.U.wl.value-.3,r=s?this.U.wl.value:this.gy(t.x,t.z);if(s)for(let o=0;o<14;o++)this.pt(t.x,r,t.z,(Math.random()-.5)*5,4+Math.random()*6,(Math.random()-.5)*5,.8,1,.8,.85,.9,.92,.8);else this.smoke(t.x,r,t.z,9,2.2,[.52,.42,.3],1.6),this.spark(t.x,r+.4,t.z,5)}else if(t.e==="ret"){let s=this.look[t.id];if(s&&this.vsee(t.x,t.z)){let r=e.B.find(l=>l.o===t.o&&l.k==="hq"),o=(r?r.x:0)-t.x,a=(r?r.z:-300)-t.z,c=Math.hypot(o,a)||1;this.ghost.push({k:t.k,o:t.o,x:s.x,z:s.z,hx:o/c,hz:a/c,ph:s.ph,t:0,wk:t.k==="kw"}),this.smoke(t.x,this.gy(t.x,t.z,t.k==="ruea")+.5,t.z,4,1.5)}delete this.look[t.id]}else if(t.e==="bko"){if(this.vsee(t.x,t.z)){let s=kt[t.k].w*3*.5;for(let r=0;r<4;r++)this.smoke(t.x+(Math.random()-.5)*s*1.5,this.gy(t.x,t.z)+r*1.2,t.z+(Math.random()-.5)*s*1.5,8,s*.8,[.6,.52,.42],2)}}else if(t.e==="hl"){let s=this.look[t.id];if(s&&this.vsee(s.x,s.z))for(let r=0;r<3;r++)this.pt(s.x+(Math.random()-.5),this.gy(s.x,s.z)+1+Math.random(),s.z+(Math.random()-.5),0,1.4,0,.5,-.2,.8,.4,1.2,.5,.9,1)}}pan(){let t=this.zm;this.cx=an(this.cx,-178,178),this.cz=an(this.cz,-178,184);let e=pn(.72,1.02,an((t-34)/110,0,1)),n=2;this.cam.position.set(this.cx+Math.sin(this.yaw)*Math.cos(e)*t,n+Math.sin(e)*t,this.cz+Math.cos(this.yaw)*Math.cos(e)*t),this.cam.lookAt(this.cx,n,this.cz),this.cam.updateMatrixWorld()}ground(t,e){let n=this.v0||(this.v0=new U),s=this.cam;n.set(t/innerWidth*2-1,1-e/innerHeight*2,.5).unproject(s).sub(s.position).normalize();let r=(2-s.position.y)/n.y;for(let o=0;o<5;o++){let a=s.position.x+n.x*r,c=s.position.z+n.z*r;r=(Math.max(this.gy(an(a,-192,192),an(c,-192,192)),this.U.wl.value)-s.position.y)/n.y}return{x:s.position.x+n.x*r,z:s.position.z+n.z*r}}px(t,e,n){let s=this.v1||(this.v1=new U);return s.set(t,e,n).project(this.cam),{x:(s.x+1)/2*innerWidth,y:(1-s.y)/2*innerHeight,z:s.z}}draw(t,e,n,s){this.tm+=e;let r=this.U;r.t.value=this.tm;let o=s<0?null:t.P[s].tm,a=t.W-.02;r.wl.value+=(a-r.wl.value)*Math.min(1,e*.7),this.wt.position.y=r.wl.value;let c=t.sea===1||t.sea===3?1:t.sea===2?.45:0;r.nite.value+=(c*.75-r.nite.value)*Math.min(1,e*.3);let l=r.nite.value;this.sun.intensity=pn(3.3,1.15,l),this.sun.color.setRGB(1,pn(.86,.93,l),pn(.68,.95,l)),this.hemi.intensity=pn(.5,.95,l),this.pan();let h=this.cx,u=this.cz,d=an(this.zm*.92,34,130),f=this.sun.shadow.camera;Math.abs(f.right-d)>4&&(f.left=f.bottom=-d,f.right=f.top=d,f.near=10,f.far=420,f.updateProjectionMatrix());let p=d/512;this.sun.target.position.set(Math.round((h-Math.sin(this.yaw)*this.zm*.12)/p)*p,0,Math.round((u-Math.cos(this.yaw)*this.zm*.12)/p)*p),this.sun.position.copy(this.sun.target.position).addScaledVector(this.sd,200);let x=o==null?null:t.V[o];for(let g=0;g<re*re;g++){let m=x?x[g]===2?1:x[g]?.5:0:1,b=this.fs[g]+=(m-this.fs[g])*Math.min(1,e*4);this.fd[g*4]=b*255}this.ft.needsUpdate=!0,this.drawU(t,e,n,s),this.drawB(t,e,s),this.drawFx(e),this.R.render(this.S,this.cam)}drawU(t,e,n,s){let r=this.c0||(this.c0=new Pt),o=this.m0||(this.m0=new Qt),a={};for(let u in this.um)a[u]=0;let c=this.look,l=0,h=(u,d,f,p,x,g,m,b,y,_,I,C=0,P=1)=>{let T=this.um[u];if(!T)return;let M=a[u];if(M>=T.instanceMatrix.count)return;a[u]++;let v=T.instanceMatrix.array,E=M*16,N=m,L=-g,D=0;v[E]=N*P,v[E+1]=0,v[E+2]=L*P,v[E+3]=0,v[E+4]=0,v[E+5]=P,v[E+6]=0,v[E+7]=0,v[E+8]=g*P,v[E+9]=C*P,v[E+10]=m*P,v[E+11]=0,v[E+12]=f,v[E+13]=p,v[E+14]=x,v[E+15]=1,T.geometry.attributes.iA.array.set([b,y,_,I],M*4),T.setColorAt(M,r.set(Xn[t.P[d].col]))};this.vis={};for(let u of t.U){let d=c[u.id];d||(d=c[u.id]={x:u.x,z:u.z,px:u.x,pz:u.z,hx:u.hx,hz:u.hz,ph:u.id*1.7,mv:0,at:0,fl:0,hp:u.hp,y:null,tk:t.t}),d.tk!==t.t&&(d.px=d.nx==null?u.x:d.nx,d.pz=d.nz==null?u.z:d.nz,d.nx=u.x,d.nz=u.z,d.tk=t.t,Math.abs(d.px-u.x)+Math.abs(d.pz-u.z)>6&&(d.px=u.x,d.pz=u.z));let f=pn(d.px,d.nx==null?u.x:d.nx,n),p=pn(d.pz,d.nz==null?u.z:d.nz,n),x=f-d.x,g=p-d.z,m=Math.hypot(x,g)/Math.max(e,.001);d.x=f,d.z=p;let b=bt[u.k],y=Math.min(1,e*(b.m===2||b.c==="e"?4:9));d.hx+=(u.hx-d.hx)*y,d.hz+=(u.hz-d.hz)*y;let _=Math.hypot(d.hx,d.hz)||1;d.mv+=((u.mv||m>.6?1:0)-d.mv)*Math.min(1,e*7),d.ph+=e*(u.k==="chang"?3.6:u.k==="ma"?10.5:u.k==="puen"||u.k==="kw"?4:u.k==="ruea"?5:8.6)*an(.35+m/b.sp*.75,.2,1.4)*d.mv;let I=u.at>0?an((u.at-n*.6)/Math.min(8,b.cd),0,1):0;if(d.at=I,u.hp<d.hp-.5&&(d.fl=.5),d.hp=u.hp,d.fl=Math.max(0,d.fl-e*3),s>=0&&t.foe(s,u.o)&&!t.seen(t.P[s].tm,u.x,u.z)){d.vz=0;continue}this.vis[u.id]=1;let C=b.m===2,P=this.gy(f,p,C),T=d.y==null?P:d.y+(P-d.y)*Math.min(1,e*12);d.y=T;let M=0;if(C)M=Math.sin(this.tm*1.3+u.id)*.025;else if(b.c==="h"||b.c==="e"||b.c==="g"){let v=this.gy(f+d.hx/_*1.5,p+d.hz/_*1.5);M=an((v-P)/1.5,-.5,.5)*.8}if(h(u.k,u.o,f,T+(C?Math.sin(this.tm*1.7+u.id*2)*.06:0),p,d.hx/_,d.hz/_,d.ph,d.mv,I,d.fl,M),d.mv>.5&&Math.random()<e*(u.k==="ma"?7:u.k==="chang"?5:C?6:.8)){let v=De(this.M,f,p)<this.U.wl.value-.1;C?this.pt(f-d.hx*3,T,p-d.hz*3,0,.1,0,1.2,2.4,1.2,.75,.8,.78,.3):v?this.pt(f,this.U.wl.value,p,0,1,0,.6,1.4,.5,.85,.88,.85,.5):this.pt(f,T+.1,p,0,.4,0,.8,1.8,.9,.7,.56,.4,.32)}}for(let u of this.ghost){u.t+=e;let d=u.wk?2.5:6;u.x+=u.hx*e*d,u.z+=u.hz*e*d,u.ph+=e*13;let f=an((2.4-u.t)/.7,0,1);this.vsee(u.x,u.z)&&h(u.k,u.o,u.x,this.gy(u.x,u.z,u.k==="ruea")-(u.k==="ruea"?u.t*.5:0),u.z,u.hx,u.hz,u.ph,1,0,.15,0,f)}this.ghost=this.ghost.filter(u=>u.t<2.4);for(let u in this.um){let d=this.um[u];d.count=a[u],d.visible=a[u]>0,a[u]&&(d.instanceMatrix.needsUpdate=!0,d.instanceColor.needsUpdate=!0,d.geometry.attributes.iA.needsUpdate=!0)}if(t.t%300===0)for(let u in c)t.byId.has(+u)||delete c[u]}drawB(t,e,n){let s={},r=this.m1||(this.m1=new Qt),o=this.c0,a=0;for(let c in this.bm)s[c]=0;for(let c of t.B){let l=kt[c.k];if(!(c.seen=c.seen||n<0||!t.foe(n,c.o)||t.seen(t.P[n].tm,c.x,c.z)))continue;let u=c.pg/l.t,d=De(this.M,c.x,c.z),f=s[c.k]++;r.makeScale(1,u<1?.12+u*.88:1,1).setPosition(c.x,Math.max(d,.6)-.05,c.z);for(let p of this.bm[c.k])f<p.instanceMatrix.count&&(p.setMatrixAt(f,r),p.material===this.clo&&p.setColorAt(f,o.set(Xn[t.P[c.o].col])));u<1&&a<20?(r.makeScale(c.w*3,5.5,c.h*3).setPosition(c.x,d,c.z),this.sca.setMatrixAt(a++,r),Math.random()<e*2&&this.smoke(c.x+(Math.random()-.5)*c.w*2,d,c.z+(Math.random()-.5)*c.h*2,1,1.4)):c.hp<l.hp*.5&&Math.random()<e*(c.hp<l.hp*.25?9:4)&&this.vsee(c.x,c.z)&&this.pt(c.x+(Math.random()-.5)*c.w,d+4,c.z+(Math.random()-.5)*c.h,.8,2.4,0,1.6,2.6,2.2,.2,.18,.16,.55),c.k==="lo"&&u>=1&&Math.random()<e*3&&this.pt(c.x+3.2,d+7,c.z-1.8,.7,1.6,.2,.8,1.6,2.4,.42,.4,.38,.4)}for(let c in this.bm)for(let l of this.bm[c])l.count=s[c],l.visible=s[c]>0,l.instanceMatrix.needsUpdate=!0,l.instanceColor&&(l.instanceColor.needsUpdate=!0);this.sca.count=a,this.sca.visible=a>0,this.sca.instanceMatrix.needsUpdate=!0,t.pts.forEach((c,l)=>{let h=De(this.M,c.x,c.z),u=c.o>=0||c.by>=0?c.pg/100:0;r.makeTranslation(c.x,h+1.6+5.2*(c.o<0&&c.by<0?.25:Math.max(.2,u)),c.z),this.fl.setMatrixAt(l,r);let d=c.o>=0?c.o:c.pg>0?c.by:-1;this.fl.setColorAt(l,o.set(d>=0&&t.P[d]?Xn[t.P[d].col]:"#d9d2bf"))}),this.fl.instanceMatrix.needsUpdate=!0,this.fl.instanceColor.needsUpdate=!0}rings(t){let e=this.m1,n=this.c0,s=this.ring,r=0;for(let[o,a,c,l,h]of t){if(r>=240)break;e.makeScale(c,1,c).setPosition(o,this.gy(o,a,h)+.16,a),s.setMatrixAt(r,e),s.setColorAt(r++,n.set(l))}s.count=r,s.visible=r>0,s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0;for(let o of this.mk)if(o.visible){let a=(this.tm-o.userData.t)/.7;o.scale.setScalar(pn(3.4,1,Math.min(1,a))),o.material.opacity=1-a,a>=1&&(o.visible=!1)}}drawFx(t){let e=this.m1,n=this.q0||(this.q0=new Hn),s=this.a0||(this.a0=new U),r=new U(0,0,1),o=new U(1,1,1),a=new U,c=0,l=0;for(let f of this.shots){f.t+=t;let p=Math.min(1,f.t/f.d),x=Math.hypot(f.X-f.x,f.Z-f.z),g=x*(f.k?.1:.2),m=pn(f.x,f.X,p),b=pn(f.z,f.Z,p),y=pn(f.y,f.Y,p)+4*g*p*(1-p);a.set(f.X-f.x,f.Y-f.y+4*g*(1-2*p),f.Z-f.z).normalize(),n.setFromUnitVectors(r,a),e.compose(s.set(m,y,b),n,o),f.k===0?c<90&&this.arr.setMatrixAt(c++,e):l<30&&(this.bal.setMatrixAt(l++,e),Math.random()<t*30&&this.pt(m,y,b,0,.2,0,.5,.8,.4,.6,.58,.54,.35))}this.shots=this.shots.filter(f=>f.t<f.d),this.arr.count=c,this.arr.visible=c>0,this.bal.count=l,this.bal.visible=l>0,this.arr.instanceMatrix.needsUpdate=this.bal.instanceMatrix.needsUpdate=!0;let h=this.P;for(let f=0;f<this.pn;f++){let p=h[f];if(p.l<=0){this.pa[f*4]=0,this.pp[f*3+1]=-99;continue}p.l-=t,p.vy-=(p.w||p.vy>2.4&&p.b>.8?9:0)*t,p.x+=p.vx*t,p.y+=p.vy*t,p.z+=p.vz*t;let x=Math.exp(-1.4*t);p.vx*=x,p.vz*=x,p.s+=p.gs*t;let g=p.l/p.L;this.pp[f*3]=p.x,this.pp[f*3+1]=p.y,this.pp[f*3+2]=p.z,this.pa[f*4]=Math.max(0,p.s*2.2),this.pa[f*4+1]=p.al*Math.min(1,g*1.5)*Math.min(1,(1-g)*8+.2),this.pa[f*4+2]=p.a,this.pa[f*4+3]=p.w,this.pc[f*3]=p.r*.7,this.pc[f*3+1]=p.g*.7,this.pc[f*3+2]=p.b*.7}let u=this.pm.geometry.attributes;u.position.needsUpdate=u.a.needsUpdate=u.c.needsUpdate=!0,this.pm.material.uniforms.h.value=innerHeight*this.dpr*.5/Math.tan(this.cam.fov*Math.PI/360);let d=an((this.U.nite.value-.25)*1.4,0,.5);if(this.rain.visible=d>.02,this.rain.visible){this.rain.material.opacity=d,this.rain.position.set(this.cx,-(this.tm*46)%60,this.cz);let f=this.rain.geometry.attributes.position;this.rain.position.y+=60,this.r2||(this.r2=this.rain.clone(),this.S.add(this.r2)),this.r2.parent!==this.S&&this.S.add(this.r2),this.r2.visible=!0,this.r2.material=this.rain.material,this.r2.position.copy(this.rain.position),this.r2.position.y-=60}else this.r2&&(this.r2.visible=!1)}};var ve,ao,Xa,vr=!0,Kf={},it={get on(){return vr},init(){if(ve){ve.state==="suspended"&&ve.resume();return}try{ve=new(window.AudioContext||window.webkitAudioContext)}catch{return}ao=ve.createDynamicsCompressor();let i=ve.createGain();i.gain.value=.8,ao.connect(i).connect(ve.destination),it.g=i,Xa=ve.createBuffer(1,ve.sampleRate*2,ve.sampleRate);let t=Xa.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;it.amb(),it.set(vr)},set(i){vr=i,it.g&&it.g.gain.setTargetAtTime(i?.8:0,ve.currentTime,.05)},n(i,t,e,n,s,r="bandpass",o){let a=ve.createBufferSource(),c=ve.createBiquadFilter(),l=ve.createGain();a.buffer=Xa,a.loop=!0,c.type=r,c.frequency.setValueAtTime(e,i),o&&c.frequency.exponentialRampToValueAtTime(o,i+t),c.Q.value=n,l.gain.setValueAtTime(s,i),l.gain.exponentialRampToValueAtTime(8e-4,i+t),a.connect(c).connect(l).connect(ao),a.start(i,Math.random()),a.stop(i+t)},o(i,t,e,n,s="sine",r){let o=ve.createOscillator(),a=ve.createGain();o.type=s,o.frequency.setValueAtTime(e,i),r&&o.frequency.exponentialRampToValueAtTime(r,i+t),a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(n,i+.006),a.gain.exponentialRampToValueAtTime(8e-4,i+t),o.connect(a).connect(ao),o.start(i),o.stop(i+t+.02)},fx(i,t=1){if(!ve||!vr||t<.03)return;let e=ve.currentTime,n={hit:.05,arw:.05,bal:.07,chop:.09}[i]||0;if(n&&e-(Kf[i]||0)<n)return;Kf[i]=e;let s=.9+Math.random()*.2,r={tick(){it.o(e,.06,900,.07*t,"triangle")},ok(){it.o(e,.12,620,.09*t,"triangle"),it.o(e+.07,.16,930,.09*t,"triangle")},no(){it.o(e,.16,190,.1*t,"square",150)},hit(){it.n(e,.09,3400*s,5,.13*t),it.o(e,.16,2100*s,.035*t,"square",1700)},arw(){it.n(e,.12,1500*s,3,.09*t,"bandpass",500),it.o(e,.09,240*s,.05*t,"triangle",160)},bal(){it.n(e,.9,900,.5,.6*t,"lowpass",60),it.o(e,.5,95*s,.6*t,"sine",34)},boom(){it.n(e,.6,600,.5,.36*t,"lowpass",70),it.o(e,.3,70,.3*t,"sine",30)},chop(){it.n(e,.05,900*s,3,.16*t),it.o(e,.06,310*s,.07*t,"triangle")},eleph(){for(let o of[1,1.5,2.02])it.o(e,.8,330*s*o,.05*t,"sawtooth",540*o);it.n(e,.7,1500,1.5,.05*t)},horse(){for(let o=0;o<4;o++)it.n(e+o*.09,.05,520*s,3,.1*t)},gong(){for(let[o,a]of[[1,.2],[1.52,.09],[2.4,.06],[3.1,.04]])it.o(e,2.2/o,150*o,a*t)},drum(){it.o(e,.34,130,.4*t,"sine",62),it.n(e,.06,420,1,.18*t)},heal(){it.o(e,.4,880,.03*t),it.o(e+.08,.4,1320,.03*t)},splash(){it.n(e,.4,1300,.7,.14*t,"bandpass",500)},horn(){for(let o of[1,1.005,2])it.o(e,1.1,196*o,.09*t,"sawtooth",208*o)},win(){[523,587,659,784,1046].forEach((o,a)=>it.o(e+a*.14,.6,o,.12*t,"triangle"))},lose(){[392,349,311,262].forEach((o,a)=>it.o(e+a*.22,.7,o,.11*t,"triangle"))}};r[i]&&r[i]()},amb(){let i=ve.createBufferSource(),t=ve.createBiquadFilter(),e=ve.createGain();i.buffer=Xa,i.loop=!0,t.type="lowpass",t.frequency.value=420,e.gain.value=.018,i.connect(t).connect(e).connect(ao),i.start(),it.wg=e,it.wf=t;let n=()=>{if(vr&&ve.state==="running"&&!it.war&&!document.hidden){let c=ve.currentTime,l=1900+Math.random()*1900,h=2+Math.random()*4|0;for(let u=0;u<h;u++)it.o(c+u*.13,.09,l*(1+Math.random()*.2),.009,"sine",l*1.35)}setTimeout(n,2500+Math.random()*6e3)};n();let s=[0,2,4,7,9,12,14,16],r=[4,5,4,2,1,2,4,2,0,1,2,4,5,4,2,1,4,5,7,5,4,2,4,5,2,1,0,1,2,1,0,-1],o=0,a=()=>{let c=it.war||0;if(vr&&it.mus!==!1&&ve.state==="running"&&!document.hidden&&it.play){let l=ve.currentTime+.03,h=r[o%32];if(h>=0&&(c>.3||o%2===0)){let u=293.7*Math.pow(2,s[h]/12);it.o(l,.5,u,.026+.012*c,"triangle"),it.o(l,.12,u*4,.008,"sine")}c>.3?(o%4===0&&it.o(l,.3,92,.2*c,"sine",55),(o%8===6||o%16===11)&&it.o(l,.2,140,.11*c,"sine",84),o%2&&it.n(l,.03,5200,2,.018*c)):o%16===0&&it.o(l,1.6,146.8,.03)}o++,setTimeout(a,c>.3?210:300)};a()}};var yr=class{constructor(t,e){this.h=e,this.url=t,this.q=[],this.ok=0}open(){return new Promise((t,e)=>{let n;try{n=new WebSocket(this.url)}catch(r){e(r);return}this.w=n;let s=setTimeout(()=>{e(new Error("to"));try{n.close()}catch{}},7e3);n.onopen=()=>{clearTimeout(s),this.ok=1,t(this)},n.onerror=()=>{clearTimeout(s),e(new Error("er"))},n.onclose=()=>{let r=this.ok;this.ok=0,r&&!this.bye&&this.h.drop&&this.h.drop()},n.onmessage=r=>{let o;try{o=JSON.parse(r.data)}catch{return}let a=this.h[o.m];a&&a(o)}})}send(t){this.ok&&this.w.readyState===1&&this.w.send(JSON.stringify(t))}close(){this.bye=1;try{this.w.close()}catch{}}};var bh={},jf={get(i,t,e){if(bh[t+e])return bh[t+e];let n=i.R,s=312,r=174,o=new ds;o.environment=i.env;let a=new dr("#ffe9c4",3.2);a.position.set(-3,5,4),o.add(a,new Ua("#fff",.5));let c=new Xe(26,s/r,.1,300),l=2;if(oo[t]){let y=i.ug&&i.ug[t]||oo[t](),_=y.clone(),I=_.attributes.color,C=y.attributes.aJ,P=new Pt(e);for(let E=0;E<I.count;E++)C.getW(E)>.5&&I.setXYZ(E,P.r*(I.getX(E)*.55+.5),P.g*(I.getX(E)*.55+.5),P.b*(I.getX(E)*.55+.5));o.add(new Me(_,new sn({vertexColors:!0,side:ze,roughness:.8})));let T=y.boundingBox||(y.computeBoundingBox(),y.boundingBox),M=(T.max.y+T.min.y)/2,v=Math.max(T.max.y-T.min.y,(T.max.z-T.min.z)*.62);c.position.set(v*1.5,M+v*.75,v*2),c.lookAt(0,M,0)}else{let y=i.mats(),_=i.tx;for(let C in i.bg[t]){let P=y[C],T=new sn({map:P?P.map:null,color:P?P.color:new Pt(e),side:ze,roughness:.8,metalness:P?P.metalness:0});o.add(new Me(i.bg[t][C],T))}let I=kt[t].w*3;c.position.set(I*1.35,I*1.55,I*2.2),c.lookAt(0,I*.24,0)}let h=new Vn(s,r,{samples:4,colorSpace:We}),u=new Uint8Array(s*r*4),d=n.getRenderTarget(),f=n.shadowMap.enabled,p=n.getClearAlpha();n.setRenderTarget(h),n.setClearAlpha(0),n.clear(),n.render(o,c),n.readRenderTargetPixels(h,0,0,s,r,u),n.setRenderTarget(d),n.setClearAlpha(p),h.dispose();let x=document.createElement("canvas");x.width=s,x.height=r;let g=x.getContext("2d"),m=g.createImageData(s,r),b=y=>(y/=255,255*Math.min(1,Math.pow(y*1.15,1/2.2)));for(let y=0;y<r;y++)for(let _=0;_<s;_++){let I=((r-1-y)*s+_)*4,C=(y*s+_)*4;m.data[C]=b(u[I]),m.data[C+1]=b(u[I+1]),m.data[C+2]=b(u[I+2]),m.data[C+3]=u[I+3]}return g.putImageData(m,0,0),bh[t+e]=x}};var Q=i=>document.getElementById(i),hv=i=>{let t=document.createElement("div");return t.innerHTML=i,t.firstElementChild},vi=(i,t,e)=>Math.min(e,Math.max(t,i)),Qf=i=>Math.floor(i).toLocaleString("en-US"),bs=i=>`${i/60|0}:${String(Math.floor(i%60)).padStart(2,"0")}`,br=(i,t)=>{try{return JSON.parse(localStorage.getItem("suek."+i))??t}catch{return t}},qi=(i,t)=>{try{localStorage.setItem("suek."+i,JSON.stringify(t))}catch{}},Ss=matchMedia("(pointer:coarse)").matches,Ae=Object.assign({q:Ss?1:2,snd:!0,mus:!0,nick:""},br("set",{})),ws=br("prg",{}),Ts=i=>String(i??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),uv=i=>{try{let t=new URL(i).hostname;return/^(localhost|127\.0\.0\.1|192\.168\.\d+\.\d+)$/.test(t)||t.endsWith(".oyadata.com")}catch{return!1}},ho=new URLSearchParams(location.search).get("srv"),po=ho&&uv(ho)?ho:"wss://suek.oyadata.com/ws",mo={pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 4l14 8-14 8z"/></svg>',menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'},Y,q=null,A=null,Rh=Q("ov"),be=Rh.getContext("2d"),he=Q("mm").getContext("2d"),Se=null,As=null;var jn=()=>q.P[A.me],nd=1,fv=["mis","vs","def"],Sh=0,Ka=i=>{let t=br("c_"+i,null);return t&&t.v===nd&&t.cfg&&t.s&&t.s.B?t:null},zh=i=>{try{localStorage.removeItem("suek.c_"+i)}catch{}};function Sr(){if(!(!q||!A||!A.rdy||A.net||A.watch||q.over||q.t<20))try{localStorage.setItem("suek.c_"+A.cfg.mode,JSON.stringify({v:nd,cfg:A.cfg,s:q.save(),at:Date.now(),cam:[Y.cx,Y.cz,Y.zm,Y.yaw],grp:A.grp})),Sh=0}catch{Sh||(Sh=1,Zt("\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E01\u0E21\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E17\u0E35\u0E48\u0E40\u0E01\u0E47\u0E1A\u0E40\u0E15\u0E47\u0E21\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E1B\u0E34\u0E14\u0E41\u0E1A\u0E1A\u0E44\u0E21\u0E48\u0E23\u0E30\u0E1A\u0E38\u0E15\u0E31\u0E27\u0E15\u0E19"))}}var id=i=>i.cfg.mode==="mis"?`\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08 ${i.cfg.mi+1} ${Yn[i.cfg.mi].n}`:i.cfg.mode==="def"?`\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E01\u0E23\u0E38\u0E07 \u0E23\u0E30\u0E25\u0E2D\u0E01 ${i.s.X?i.s.X.w:0}`:`\u0E2A\u0E39\u0E49\u0E01\u0E31\u0E1A\u0E04\u0E2D\u0E21 ${Cr[i.cfg.map].n}`;function Fh(i){let t=Ka(i);if(!t)return Mi();it.init();let e;try{e=wo(t.cfg),e.load(t.s),e.save()}catch{zh(i),Mi(),Zt("\u0E28\u0E36\u0E01\u0E17\u0E35\u0E48\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E44\u0E27\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22");return}yi(t.cfg,{sim:e,res:t})}function sd(i,t,e){let n=Ka(i);if(!n)return t();Cs("\u0E21\u0E35\u0E28\u0E36\u0E01\u0E04\u0E49\u0E32\u0E07\u0E2D\u0E22\u0E39\u0E48",`<p>${Ts(id(n))} \u0E40\u0E25\u0E48\u0E19\u0E44\u0E1B\u0E41\u0E25\u0E49\u0E27 ${bs(n.s.t/10)}</p><button class="go" id="gc">\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D</button><button id="gn">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48 \u0E25\u0E1A\u0E28\u0E36\u0E01\u0E40\u0E14\u0E34\u0E21</button>`,e),Q("gc").onclick=()=>Fh(i),Q("gn").onclick=()=>{zh(i),t()}}var cn=i=>{!q||q.over||A.watch||(A.net?Se.send({m:"c",c:i}):A.cq.push({o:A.me,c:i}))},Zt=(i,t="")=>{let e=document.createElement("p");e.textContent=i,e.className=t;let n=Q("msg");for(t==="hint"&&n.querySelectorAll(".hint").forEach(s=>s.remove());n.children.length>(innerHeight<520?0:2);)n.firstChild.remove();n.append(e),setTimeout(()=>e.remove(),t==="hint"?6500:3400)};function yi(i,t={}){q=t.sim||wo(i),A={cfg:i,me:t.me||0,net:!!t.net,cq:[],kq:[],acc:0,pz:0,sel:new Set,bsel:0,mode:"",plc:null,box:null,grp:[[],[],[]],t0:performance.now(),hintT:0,hi:-1,war:0,noatk:0,end:0,camT:null},Q("menu").hidden=Q("sub").hidden=!0,Q("load").hidden=!1,Q("ldt").textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E15\u0E23\u0E35\u0E22\u0E21"+Cr[q.M.id].n,setTimeout(()=>{Y.load(q.M,q);let e=q.B.find(s=>s.o===A.me&&s.k==="hq");Y.cx=e?e.x:0,Y.cz=(e?e.z:0)+6,Y.zm=innerWidth<innerHeight?92:78,Y.yaw=0,Y.fs.fill(0),Y.look={},Y.ghost=[],Y.shots=[],t.res&&([Y.cx,Y.cz,Y.zm]=t.res.cam,Y.yaw=+t.res.cam[3]||0,Array.isArray(t.res.grp)&&(A.grp=t.res.grp)),bv(),!t.net&&navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{}),Q("load").hidden=!0,Q("hud").hidden=!1,A.rdy=1,Q("bpz").hidden=!!t.net,Q("bpz").innerHTML=mo.pause,Ge(),Yi(),it.play=1,it.fx("gong"),t.ready&&t.ready();let n=i.mode==="mis"?Yn[i.mi]:null;t.res?(go(),Q("msg").innerHTML="",Zt("\u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E17\u0E35\u0E48\u0E40\u0E14\u0E34\u0E21\u0E41\u0E25\u0E49\u0E27 \u0E41\u0E15\u0E30\u0E1B\u0E38\u0E48\u0E21\u0E40\u0E25\u0E48\u0E19\u0E21\u0E38\u0E21\u0E02\u0E27\u0E32\u0E1A\u0E19\u0E40\u0E21\u0E37\u0E48\u0E2D\u0E1E\u0E23\u0E49\u0E2D\u0E21","hint")):n?Zt(n.b):i.mode==="def"?Zt("\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E23\u0E30\u0E25\u0E2D\u0E01\u0E41\u0E23\u0E01\u0E08\u0E30\u0E21\u0E32\u0E43\u0E19 1 \u0E19\u0E32\u0E17\u0E35\u0E04\u0E23\u0E36\u0E48\u0E07"):Zt("\u0E23\u0E37\u0E49\u0E2D\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E02\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22\u0E43\u0E2B\u0E49\u0E44\u0E14\u0E49\u0E01\u0E48\u0E2D\u0E19")},60)}var td=0;Q("goal").onclick=()=>{let i=Q("goal");clearTimeout(td),i.classList.toggle("min")||(td=setTimeout(()=>i.classList.add("min"),7e3)),it.fx("tick")};function kh(){Sr(),Q("msg").innerHTML="",Se&&(Se.close(),Se=null),As=null,A=null,q=null,it.play=0,it.war=0,Q("hud").hidden=!0,Q("sub").hidden=!0,Mi()}var Ih=performance.now(),wh=60,qa=0;function Ph(i){requestAnimationFrame(Ph);let t=Math.min(.1,(i-Ih)/1e3);if(Ih=i,document.hidden)return;if(!q){en&&Ev(t);return}if(!A.rdy)return;wh+=(1/Math.max(t,.001)-wh)*.05,wh<24&&Y.dpr>.75?(qa+=t,qa>3&&(qa=0,Y.dpr=Math.max(.75,Y.dpr*.82),Y.sz(),Bh())):qa=0,pv(t);let e=1;if(A.net){for(A.acc+=t*(A.kq.length>4?1.6:A.kq.length>2?1.15:1);A.acc>=hn&&A.kq.length;)A.acc-=hn,Lh(A.kq.shift().c.map(([n,s])=>({o:n,c:s})));A.acc>hn&&(A.acc=hn),e=A.acc/hn}else if(A.pz){if(A.cq.length)for(let n of A.cq.splice(0))q.cmd(n.o,n.c)}else{A.acc+=t;let n=0;for(;A.acc>=hn&&n++<3;)A.acc-=hn,Lh(A.cq.splice(0));A.acc>hn&&(A.acc=0),e=A.acc/hn}yv(),Y.draw(q,t,vi(e,0,1),A.watch?-1:A.me),Mv(),(A.hu=(A.hu||0)-t)<0&&(A.hu=.25,Tv())}function Lh(i){q.step(i);let t=0;for(let e of q.ev)Y.event(e,q,A.me),dv(e),e.e==="sh"&&t++;A.war=Math.max(0,A.war*.985+(t?.05:0)),it.war=Math.min(1,A.war),A.net&&q.t%50===0&&Se.send({m:"h",t:q.t,h:q.hash()}),q.t%100===0&&Sr(),q.over&&!A.end&&(A.end=1,A.net||zh(A.cfg.mode),setTimeout(xd,1800))}var Th=(i,t)=>{if(!Y.vsee(i,t))return 0;let e=Math.hypot(i-Y.cx,t-Y.cz);return vi(1-e/(Y.zm*1.25),0,1)*vi(70/Y.zm,.4,1)};function dv(i){let t=A.me;if(i.e==="sh"){let e=Th(i.x,i.z);if(!e)return;i.k==="tha"?it.fx("arw",e):i.k==="puen"||i.k==="ruea"||i.k==="pom"?it.fx("bal",e*.8):(it.fx("hit",e),i.k==="chang"&&Math.random()<.3&&it.fx("eleph",e))}else i.e==="bm"?it.fx("boom",Th(i.x,i.z)*.6):i.e==="bko"?it.fx("boom",Th(i.x,i.z)):i.e==="bok"&&i.o===t?(it.fx("ok"),Zt(kt[i.k].n+"\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E40\u0E2A\u0E23\u0E47\u0E08\u0E41\u0E25\u0E49\u0E27"),A.bsel===i.id&&Ge()):i.e==="uok"&&i.o===t?i.k==="chang"?it.fx("eleph",.7):i.k==="ma"?it.fx("horse"):it.fx("tick"):i.e==="cap"?(i.o===t||!q.foe(t,i.o))&&(it.fx("gong"),Zt(`\u0E22\u0E36\u0E14${Us[q.pts[i.p].k].n}\u0E44\u0E14\u0E49\u0E41\u0E25\u0E49\u0E27`)):i.e==="lost"&&i.o===t?(it.fx("horn"),Zt(`\u0E40\u0E2A\u0E35\u0E22${Us[q.pts[i.p].k].n}\u0E43\u0E2B\u0E49\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01`),ed(q.pts[i.p])):i.e==="atk"&&i.o===t?(it.fx("horn",.8),Zt("\u0E04\u0E48\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32\u0E16\u0E39\u0E01\u0E42\u0E08\u0E21\u0E15\u0E35"),ed(i)):i.e==="lv"&&i.o===t?(it.fx("gong"),Zt(`\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19 ${i.l} \u0E41\u0E25\u0E49\u0E27 \u0E2A\u0E23\u0E49\u0E32\u0E07\u0E02\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E44\u0E14\u0E49`),Ge()):i.e==="say"?(it.fx("horn",.8),Zt(i.m)):i.e==="sea"?(i.s==="flood"&&Zt("\u0E19\u0E49\u0E33\u0E17\u0E48\u0E27\u0E21\u0E17\u0E38\u0E48\u0E07 \u0E17\u0E2B\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E0A\u0E49\u0E32 \u0E0A\u0E49\u0E32\u0E07\u0E25\u0E38\u0E22\u0E44\u0E14\u0E49 \u0E40\u0E23\u0E37\u0E2D\u0E41\u0E25\u0E48\u0E19\u0E40\u0E02\u0E49\u0E32\u0E19\u0E32\u0E44\u0E14\u0E49"),i.s==="dry"&&Zt("\u0E19\u0E49\u0E33\u0E25\u0E14\u0E41\u0E25\u0E49\u0E27")):i.e==="out"?i.o!==t&&q.P.length>2&&Zt(`${q.P[i.o].n} \u0E1E\u0E48\u0E32\u0E22\u0E28\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27`):i.e==="wave"&&!q.foe(t,i.o)&&i.o!==t&&Zt("\u0E1E\u0E27\u0E01\u0E40\u0E14\u0E35\u0E22\u0E27\u0E01\u0E31\u0E19\u0E22\u0E01\u0E17\u0E31\u0E1E\u0E41\u0E25\u0E49\u0E27")}var Ya=[],ed=i=>Ya.push({x:i.x,z:i.z,t:4}),mn={};function pv(i){let t=Y.zm*.95*i,e=(mn.ArrowRight||mn.KeyD?1:0)-(mn.ArrowLeft||mn.KeyA?1:0),n=(mn.ArrowDown||mn.KeyS?1:0)-(mn.ArrowUp||mn.KeyW?1:0),s=(mn.KeyE?1:0)-(mn.KeyQ?1:0);if(s&&(Y.yaw+=s*i*1.5,A.yT=null),A.yT!=null){let r=A.yT-Y.yaw;r-=Math.round(r/6.28319)*6.28319,Y.yaw+=r*(1-Math.exp(-i*9)),Math.abs(r)<.01&&(Y.yaw=A.yT,A.yT=null)}{let r=Q("cmp"),o=Math.atan2(Math.sin(Y.yaw),Math.cos(Y.yaw)),a=Math.abs(o)<.02;r.hidden!==a&&(r.hidden=a),a||(r.firstElementChild.style.transform=`rotate(${o}rad)`)}if(e||n){let r=Math.cos(Y.yaw),o=Math.sin(Y.yaw);Y.cx+=(e*r+n*o)*t,Y.cz+=(n*r-e*o)*t,A.camT=null}if(A.camT){let r=1-Math.exp(-i*7);Y.cx+=(A.camT.x-Y.cx)*r,Y.cz+=(A.camT.z-Y.cz)*r,Math.hypot(A.camT.x-Y.cx,A.camT.z-Y.cz)<1&&(A.camT=null)}if(A.vel){Y.cx+=A.vel.x*i,Y.cz+=A.vel.z*i;let r=Math.exp(-i*6);A.vel.x*=r,A.vel.z*=r,Math.hypot(A.vel.x,A.vel.z)<1&&(A.vel=null)}}var Uh=(i,t)=>{A.camT={x:i+Math.sin(Y.yaw)*4,z:t+Math.cos(Y.yaw)*4}},Dn=new Map,Sn=null,Es=Q("gl"),Oh=i=>{let t=Y.look[i.id];return Y.px(t?t.x:i.x,Y.gy(i.x,i.z,i.k==="ruea")+(i.bld?4:bt[i.k].rad*1.1),t?t.z:i.z)};function Dh(i,t,e,n=Ss?34:22){let s=null,r=1e9;for(let o of q.U){if(!Y.vis[o.id]||!e(o))continue;let a=Oh(o),c=Math.hypot(a.x-i,a.y-t),l=Math.max(n,bt[o.k].rad*760/Y.zm);c<l&&c<r&&(r=c,s=o)}return s}function Nh(i,t){for(let e of q.B){if(!t(e)||!(e.seen||e.o===A.me))continue;let n=e.k==="hq"?9:4,s=Math.sin(Y.yaw),r=Math.cos(Y.yaw);for(let o=0;o<=n;o+=1.5)if(Math.abs(i.x+s*o-e.x)<e.w*3/2+1&&Math.abs(i.z+r*o-e.z)<e.h*3/2+1)return e}return null}var uo=i=>i.o===A.me&&!i.kw,$i=i=>q.foe(A.me,i.o),Za=()=>[...A.sel].map(i=>q.byId.get(i)).filter(i=>i&&!i.bld),gn=(i,t)=>{A.sel=new Set(i),A.bsel=0,A.plc=null,i.length&&!t&&it.fx("tick"),Ge(),Yi()};function rd(i,t,e={}){if(!q||A.end)return;let n=Y.ground(i,t);if(A.plc){xv(n);return}let s=Za(),r=Dh(i,t,uo);if(e.cmd){Ah(n,i,t,s);return}if(r){let a=performance.now();if(A.lu===r.id&&a-A.lt<420){gn(q.U.filter(c=>uo(c)&&c.k===r.k&&mv(c)).map(c=>c.id)),A.lu=0;return}if(e.add)A.sel.has(r.id)?A.sel.delete(r.id):A.sel.add(r.id),gn([...A.sel]);else if(e.mouse||A.sel.has(r.id)&&A.sel.size>1&&A.lu===r.id)gn([r.id]);else{let c=[r];for(let l=0;l<c.length&&c.length<60;l++)for(let h of q.U)uo(h)&&!c.includes(h)&&Math.hypot(h.x-c[l].x,h.z-c[l].z)<6.5&&c.push(h);gn(c.map(l=>l.id))}A.lu=r.id,A.lt=a;return}if(s.length&&!e.mouse&&(Dh(i,t,$i)||Nh(n,$i))){Ah(n,i,t,s);return}let o=Nh(n,a=>a.o===A.me);if(o){A.sel.clear(),A.bsel=o.id,it.fx("tick"),Ge(),Yi();return}if(s.length&&!e.mouse){Ah(n,i,t,s);return}if(A.bsel&&!e.mouse){let a=q.byId.get(A.bsel);if(a&&kt[a.k].tr&&!e.mouse&&A.mode==="ra"){cn({t:"ra",b:a.id,x:n.x,z:n.z}),Y.mark(n.x,n.z,"#ffd76a"),A.mode="",Ge();return}}(A.sel.size||A.bsel)&&gn([],1)}function Ah(i,t,e,n){if(!n.length){let o=A.bsel&&q.byId.get(A.bsel);o&&kt[o.k].tr&&(cn({t:"ra",b:o.id,x:i.x,z:i.z}),Y.mark(i.x,i.z,"#ffd76a"),it.fx("tick"));return}let s=Dh(t,e,$i)||Nh(i,$i),r=n.map(o=>o.id);s?(cn({t:"at",u:r,g:s.id}),Y.mark(s.x,s.z,"#ff5a4a")):(cn({t:"mv",u:r,x:i.x,z:i.z,a:A.noatk?0:1}),Y.mark(i.x,i.z,A.noatk?"#8fd0ff":"#7dff9a")),it.fx(n.some(o=>o.k==="chang")?"eleph":n.some(o=>o.k==="ma")?"horse":"drum",.4)}var mv=i=>{let t=Oh(i);return t.x>0&&t.y>0&&t.x<innerWidth&&t.y<innerHeight},gv=(i,t,e)=>{let n=Math.min(i.x,t.x),s=Math.max(i.x,t.x),r=Math.min(i.y,t.y),o=Math.max(i.y,t.y),a=q.U.filter(c=>{if(!uo(c))return!1;let l=Oh(c);return l.x>n&&l.x<s&&l.y>r&&l.y<o}).map(c=>c.id);gn(e?[...new Set([...A.sel,...a])]:a)};Es.addEventListener("pointerdown",i=>{if(q&&(it.init(),Es.setPointerCapture(i.pointerId),Dn.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,t:performance.now(),b:i.button,m:i.pointerType==="mouse",mv:0}),A.vel=null,A.camT=null,Dn.size===2)){let[t,e]=[...Dn.values()];A.yT=null,Sn={d:Math.hypot(t.x-e.x,t.y-e.y),a:Math.atan2(e.y-t.y,e.x-t.x),x:(t.x+e.x)/2,y:(t.y+e.y)/2,tw:0},A.box=null;for(let n of Dn.values())n.mv=99}});Es.addEventListener("pointermove",i=>{let t=Dn.get(i.pointerId);if(!q)return;if(!t){A.plc&&i.pointerType==="mouse"&&(A.plc.p=Y.ground(i.clientX,i.clientY));return}let e=t.x,n=t.y;if(t.x=i.clientX,t.y=i.clientY,t.mv=Math.max(t.mv,Math.hypot(t.x-t.x0,t.y-t.y0)),Dn.size>=2){let[h,u]=[...Dn.values()],d=Math.max(20,Math.hypot(h.x-u.x,h.y-u.y)),f=Math.atan2(u.y-h.y,u.x-h.x),p=(h.x+u.x)/2,x=(h.y+u.y)/2,g=f-Sn.a;g-=Math.round(g/6.28319)*6.28319;let m=Y.ground(Sn.x,Sn.y);Y.zm=vi(Y.zm*Math.max(20,Sn.d)/d,30,150),Sn.tw+=g,Sn.on?Y.yaw+=g:Math.abs(Sn.tw)>.1&&(Sn.on=1),Sn.d=d,Sn.a=f,Sn.x=p,Sn.y=x,Y.pan();let b=Y.ground(p,x);Y.cx+=m.x-b.x,Y.cz+=m.z-b.z,Y.pan();return}if(t.m&&t.b===1){Y.yaw-=(t.x-e)*.006,A.yT=null;return}if(t.mv<9)return;if(A.plc){A.plc.p=Y.ground(t.x,t.y-(t.m?0:46));return}if(t.m&&t.b===0||!t.m&&A.mode==="box"){A.box={a:{x:t.x0,y:t.y0},b:{x:t.x,y:t.y}};return}let s=Y.ground(e,n),r=Y.ground(t.x,t.y),o=s.x-r.x,a=s.z-r.z;Y.cx+=o,Y.cz+=a;let c=performance.now(),l=Math.max(8,c-(t.lt||c-16));t.lt=c,t.vx=o/l*1e3,t.vz=a/l*1e3});var od=i=>{let t=Dn.get(i.pointerId);if(t&&(Dn.delete(i.pointerId),!(!q||A.watch))){if(A.box){gv(A.box.a,A.box.b,i.shiftKey),A.box=null,A.mode==="box"&&(A.mode="",Yi());return}i.type!=="pointercancel"&&(t.mv<9?performance.now()-t.t<700&&rd(t.x,t.y,{mouse:t.m,cmd:t.m&&t.b===2,add:i.shiftKey}):Dn.size===0&&!A.plc&&performance.now()-(t.lt||0)<60&&!(t.m&&t.b===0)&&(A.vel={x:vi(t.vx||0,-160,160),z:vi(t.vz||0,-160,160)}))}};Es.addEventListener("pointerup",od);Es.addEventListener("pointercancel",od);Es.addEventListener("contextmenu",i=>i.preventDefault());Es.addEventListener("wheel",i=>{q&&(i.preventDefault(),Y.zm=vi(Y.zm*(1+Math.sign(i.deltaY)*.09),30,150))},{passive:!1});addEventListener("keydown",i=>{if(i.target.tagName==="INPUT"||(mn[i.code]=1,!q||i.repeat))return;i.code==="Escape"&&(A.plc||A.sel.size||A.bsel?gn([],1):_o()),i.code==="Space"&&!A.net&&(i.preventDefault(),go()),i.code==="KeyB"&&(gn([],1),A.mode="bd",Ge()),i.code==="KeyF"&&ld(),i.code==="KeyH"&&cn({t:"st",u:[...A.sel],h:1});let t=/^Digit([1-3])$/.exec(i.code);if(t){let e=t[1]-1;i.ctrlKey||i.shiftKey?(i.preventDefault(),hd(e)):ud(e)}});addEventListener("keyup",i=>mn[i.code]=0);addEventListener("blur",()=>{for(let i in mn)mn[i]=0;Dn.clear()});Q("mm").addEventListener("pointerdown",ad);Q("mm").addEventListener("pointermove",i=>{i.buttons&&ad(i)});function ad(i){if(!q)return;let t=Q("mm").getBoundingClientRect(),e=((i.clientX-t.left)/t.width-.5)*384,n=((i.clientY-t.top)/t.height-.5)*384;if(i.button===2&&A.sel.size){cn({t:"mv",u:[...A.sel],x:e,z:n,a:1});return}A.camT=null,Y.cx=e+Math.sin(Y.yaw)*4,Y.cz=n+Math.cos(Y.yaw)*4}var ja=i=>{let t=kt[A.plc.k];return{x:Math.round((i.x+192)/3-t.w/2),z:Math.round((i.z+192)/3-t.h/2)}};function xv(i){A.plc.p=i;let t=ja(i),e=q.can(A.me,A.plc.k,t.x,t.z);if(!Ss){cd();return}Ge()}function cd(){let i=ja(A.plc.p),t=A.plc.k,e=q.can(A.me,t,i.x,i.z);if(e){Zt(e),it.fx("no");return}cn({t:"bd",k:t,x:i.x,z:i.z}),it.fx("chop"),A.plc=null,A.mode="bd",Ge()}var _v=i=>{let t=q.B.find(e=>e.o===A.me&&e.k==="hq");if(A.plc={k:i,p:{x:Y.cx,z:Y.cz}},kt[i].wat&&t){let e=1e9,n=null;for(let s=0;s<128;s+=1)for(let r=0;r<128;r+=1){let o=r*3-192,a=s*3-192,c=Math.hypot(o-t.x,a-t.z);c<58&&c<e&&!q.can(A.me,i,r,s)&&(e=c,n={x:(r+kt[i].w/2)*3-192,z:(s+kt[i].h/2)*3-192})}n&&(A.plc.p=n,Uh(n.x,n.z))}else{let e=ja(A.plc.p);if(t&&q.can(A.me,i,e.x,e.z)){let n=1e9,s=null;for(let r=-18;r<=18;r++)for(let o=-18;o<=18;o++){let a=t.cx+o,c=t.cz+r,l=Math.hypot((a+kt[i].w/2)*3-192-Y.cx,(c+kt[i].h/2)*3-192-Y.cz);l<n&&!q.can(A.me,i,a,c)&&(n=l,s={x:(a+kt[i].w/2)*3-192,z:(c+kt[i].h/2)*3-192})}s&&(A.plc.p=s,vv(s)||Uh(s.x,s.z))}}A.sel.clear(),A.bsel=0,Ge(),Yi()},vv=i=>{let t=Y.px(i.x,2,i.z);return t.x>30&&t.x<innerWidth-30&&t.y>120&&t.y<innerHeight-220};function Bh(){let i=Math.min(2,devicePixelRatio||1);Rh.width=innerWidth*i,Rh.height=innerHeight*i,be.setTransform(i,0,0,i,0,0)}function yv(){let i=[];for(let n of Za()){let s=Y.look[n.id];i.push([s?s.x:n.x,s?s.z:n.z,bt[n.k].rad*1.35+.25,"#8dff9e",n.k==="ruea"])}for(let n of q.U)n.kw&&i.push([n.x,n.z,2.6,"#ffd76a"]);let t=A.bsel&&q.byId.get(A.bsel);t&&(i.push([t.x,t.z,t.w*3*.68,"#8dff9e"]),t.rx!=null&&i.push([t.rx,t.rz,1.6,"#ffd76a"])),Y.rings(i);let e=Y.plot;if(e.visible=!!A.plc,A.plc){let n=kt[A.plc.k],s=ja(A.plc.p),r=(s.x+n.w/2)*3-192,o=(s.z+n.h/2)*3-192;A.plc.w=q.can(A.me,A.plc.k,s.x,s.z),e.scale.set(n.w*3,1,n.h*3),e.position.set(r,Math.max(De(q.M,r,o),q.W)+.6,o),e.material.color.set(A.plc.w?"#ff4a3a":"#4dff88")}}function Mv(){be.clearRect(0,0,innerWidth,innerHeight);let i=(e,n,s,r,o)=>{be.fillStyle="rgba(10,8,6,.75)",be.fillRect(e-s/2-1,n-1,s+2,6),be.fillStyle=o,be.fillRect(e-s/2,n,s*r,4)},t=62/Y.zm;for(let e of q.U){if(!Y.vis[e.id])continue;let n=bt[e.k];if(!A.sel.has(e.id)&&e.hp>=n.hp-1&&!e.kw)continue;let r=Y.px(Y.look[e.id].x,Y.look[e.id].y+(n.c==="e"?6.6:n.c==="h"||n.c==="b"?3.6:3),Y.look[e.id].z);i(r.x,r.y,(n.c==="e"||n.c==="b"?44:24)*Math.max(.7,t),vi(e.hp/n.hp,0,1),$i(e)?"#ff5a48":e.o===A.me?"#6fe07a":"#6fb8ff")}for(let e of q.B){if(!e.seen&&e.o!==A.me)continue;let n=kt[e.k],s=e.pg/n.t;if(e.hp>=n.hp-1&&A.bsel!==e.id)continue;let r=Y.px(e.x,8,e.z);if(r.x<-50||r.x>innerWidth+50)continue;let o=Math.max(40,n.w*17*t);i(r.x,r.y,o,vi(e.hp/n.hp,0,1),$i(e)?"#ff5a48":"#6fe07a"),s<1&&i(r.x,r.y+7,o,s,"#ffcf5a")}if(A.box){let{a:e,b:n}=A.box;be.strokeStyle="#8dff9e",be.lineWidth=2,be.fillStyle="rgba(120,255,150,.12)",be.fillRect(e.x,e.y,n.x-e.x,n.y-e.y),be.strokeRect(e.x,e.y,n.x-e.x,n.y-e.y)}be.textAlign="center",be.font="700 14px Sarabun";for(let e of q.pts){let n=Y.px(e.x,11,e.z);if(n.z>1||n.x<0||n.x>innerWidth||n.y<60||n.y>innerHeight)continue;let s=Us[e.k].n;be.lineWidth=3,be.strokeStyle="rgba(0,0,0,.7)",be.strokeText(s,n.x,n.y),be.fillStyle=e.o<0?"#fff":Xn[q.P[e.o].col],be.fillStyle=e.o<0?"#fff":e.o===A.me?"#a9ffb0":$i(e)?"#ffb0a4":"#b7dcff",be.fillText(s,n.x,n.y),e.pg>0&&e.pg<100&&i(n.x,n.y+6,46,e.pg/100,"#ffcf5a")}if(A.plc&&A.plc.w){let e=Y.px(A.plc.p.x,3,A.plc.p.z);be.lineWidth=4,be.strokeStyle="#000",be.strokeText(A.plc.w,e.x,e.y),be.fillStyle="#ffb0a4",be.fillText(A.plc.w,e.x,e.y)}}var co=null;function bv(){let i=q.M;co=document.createElement("canvas"),co.width=co.height=128;let t=co.getContext("2d"),e=t.createImageData(128,128);for(let n=0;n<16384;n++){let s=i.cell[n],r=n*4,o=s<.1?[52,84,92]:s<1.1?[128,140,66]:s<2.1?[104,116,58]:[140,122,82],a=i.V,c=(n/128|0)*a+n%128;i.road[c]>.4&&(o=[186,136,92]),i.blk[n]===2?o=[196,110,78]:i.blk[n]===1&&(o=[120,62,44]),i.brg[n]&&(o=[214,170,110]),e.data.set([...o,255],r)}t.putImageData(e,0,0)}function Sv(){let t=q.M,e=c=>(c/384+.5)*256;if(he.imageSmoothingEnabled=!0,he.drawImage(co,0,0,256,256),q.wl>2){he.fillStyle="rgba(60,96,104,.5)";for(let c=0;c<128;c+=2)for(let l=0;l<128;l+=2)t.cell[c*128+l]<q.W-.4&&t.cell[c*128+l]>.1&&he.fillRect(l*2,c*2,4,4)}let n=q.V[jn().tm];if(!A.watch){let c=256/re;for(let l=0;l<re*re;l++)n[l]!==2&&(he.fillStyle=n[l]?"rgba(6,8,6,.42)":"rgba(6,8,6,.86)",he.fillRect(l%re*c,(l/re|0)*c,c+.5,c+.5))}for(let c of q.pts)he.fillStyle=c.o<0?"#fff":Xn[q.P[c.o].col],he.beginPath(),he.arc(e(c.x),e(c.z),5,0,7),he.fill(),he.lineWidth=1.5,he.strokeStyle="#000",he.stroke();for(let c of q.B)if(c.seen||c.o===A.me){he.fillStyle=Xn[q.P[c.o].col];let l=c.k==="hq"?14:8;he.fillRect(e(c.x)-l/2,e(c.z)-l/2,l,l)}for(let c of q.U)(!$i(c)||q.seen(jn().tm,c.x,c.z))&&(he.fillStyle=c.kw?"#ffd76a":Xn[q.P[c.o].col],he.fillRect(e(c.x)-2.5,e(c.z)-2.5,5,5));for(let c of Ya)c.t-=.25,he.strokeStyle="#ff5a48",he.lineWidth=3,he.beginPath(),he.arc(e(c.x),e(c.z),6+c.t%1*16,0,7),he.stroke();Ya=Ya.filter(c=>c.t>0);let s=Y.ground(0,70),r=Y.ground(innerWidth,70),o=Y.ground(innerWidth,innerHeight),a=Y.ground(0,innerHeight);he.strokeStyle="#fff",he.lineWidth=2,he.beginPath(),[s,r,o,a].forEach((c,l)=>he[l?"lineTo":"moveTo"](e(c.x),e(c.z))),he.closePath(),he.stroke()}var wv={dry:"\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E25\u0E49\u0E07",rise:"\u0E19\u0E49\u0E33\u0E01\u0E33\u0E25\u0E31\u0E07\u0E02\u0E36\u0E49\u0E19",flood:"\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01",fall:"\u0E19\u0E49\u0E33\u0E01\u0E33\u0E25\u0E31\u0E07\u0E25\u0E14"};function Tv(){let i=jn(),[t,e]=q.inc(A.me),n=q.pop(A.me),s=q.cap(A.me),r="";if(!q.o.noSea){let l=q.o.sea||null||[["dry",2100],["rise",300],["flood",1050],["fall",300]],h=(l[q.sea][1]-q.st)/10;r=`<span>${wv[l[q.sea][0]]}${h<9999?` <small>${bs(h)}</small>`:""}</span>`}Q("res").innerHTML=`<span><i style="background:#f0dfae"></i>${Qf(i.r)}<small>\u0E02\u0E49\u0E32\u0E27 +${t|0}</small></span><span><i style="background:#a86c3c"></i>${Qf(i.w)}<small>\u0E44\u0E21\u0E49 +${e|0}</small></span><span class="${n>=s?"bad":""}">${n}/${s}<small>\u0E04\u0E19</small></span>${r}<span><small>${bs(q.t/10)}</small></span>`;let o=Q("goal"),a=A.cfg;if(a.mode==="mis"){let l=Yn[a.mi];o.hidden=!1;let h=-1;o.innerHTML=`<b>${l.n}</b>`+l.goals.map((u,d)=>{let[f,p]=u.f(q),x=f>=p;return!x&&h<0&&(h=d),`<div class="${x?"ok":""}${d===h?" nx":""}"><span>${u.t}</span><span>${a.mi===5?bs(p-f):p>1?`${f}/${p}`:""}</span></div>`}).join(""),l.hint&&h>=0&&(h!==A.hi||performance.now()-A.hintT>45e3)&&!A.end&&!Q("msg").children.length&&(A.hi=h,A.hintT=performance.now(),Zt(l.hint[h],"hint"))}else a.mode==="def"?(o.hidden=!1,o.innerHTML=`<b>\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E01\u0E23\u0E38\u0E07</b><div class="nx"><span>\u0E23\u0E30\u0E25\u0E2D\u0E01</span><span>${q.X.w}/12</span></div>${q.X.w<12?`<div class="nx"><span>\u0E23\u0E30\u0E25\u0E2D\u0E01\u0E15\u0E48\u0E2D\u0E44\u0E1B</span><span>${bs(Math.max(0,(q.X.nx-q.t)/10))}</span></div>`:""}`):q.P.length>2?(o.hidden=!1,o.innerHTML=q.P.map(l=>`<div class="${l.out?"ok":""}${l===i?" nx":""}"><span style="color:${l.tm===i.tm?"#a9ffb0":"#ffb0a4"}">${Ts(l.n)}</span><span>${l.out?"\u0E1E\u0E48\u0E32\u0E22":"\u0E02\u0E31\u0E49\u0E19 "+l.lv}</span></div>`).join("")):o.hidden=!0;Sv();for(let l of A.sel)q.byId.has(l)||A.sel.delete(l);let c=A.sel.size+"|"+A.bsel+"|"+(i.r/10|0)+"|"+(i.w/10|0)+"|"+i.lv+"|"+i.up+"|"+n+"|"+(A.bsel?(()=>{let l=q.byId.get(A.bsel);return l?l.q.length+":"+(l.qt/6|0)+":"+(l.pg<kt[l.k].t?l.pg/6|0:"")+":"+(l.hp/60|0):(A.bsel=0,"x")})():"")+(A.plc?A.plc.w:"");c!==A.pk&&(A.pk=c,!Dn.size&&!A.pd&&Ge())}var ld=()=>{let i=q.U.filter(t=>uo(t)&&t.k!=="ruea");gn(i.map(t=>t.id)),i.length||Zt("\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E21\u0E35\u0E17\u0E2B\u0E32\u0E23")},hd=i=>{A.sel.size&&(A.grp[i]=[...A.sel],Zt(`\u0E08\u0E31\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E01\u0E2D\u0E07\u0E17\u0E35\u0E48 ${i+1} \u0E41\u0E25\u0E49\u0E27`),Yi())},ud=i=>{let t=A.grp[i].filter(n=>q.byId.has(n));if(!t.length){Zt(A.sel.size?"\u0E41\u0E15\u0E30\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E08\u0E31\u0E14\u0E01\u0E2D\u0E07\u0E19\u0E35\u0E49":"\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E01\u0E48\u0E2D\u0E19 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E04\u0E49\u0E32\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E08\u0E31\u0E14\u0E01\u0E2D\u0E07");return}let e=t.length===A.sel.size&&t.every(n=>A.sel.has(n));if(gn(t),e){let n=q.byId.get(t[0]);Uh(n.x,n.z)}};function Yi(){let i=Q("acts");if(!A||A.watch){i.innerHTML="";return}i.innerHTML=`<button id="abd" aria-pressed="${A.mode==="bd"||!!A.plc}">\u0E2A\u0E23\u0E49\u0E32\u0E07</button><button id="aal">\u0E17\u0E31\u0E49\u0E07\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E</button>${Ss?`<button id="abx" aria-pressed="${A.mode==="box"}">\u0E25\u0E32\u0E01\u0E40\u0E25\u0E37\u0E2D\u0E01</button>`:""}${A.net?'<button id="ach">\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21</button>':""}<span class="grp">${[0,1,2].map(t=>`<button data-g="${t}">${t+1}</button>`).join("")}</span>`,Q("abd").onclick=()=>{it.init();let t=A.mode==="bd"&&!A.plc;gn([],1),A.mode=t?"":"bd",A.plc=null,Ge(),Yi(),it.fx("tick")},Q("aal").onclick=ld,Q("abx")&&(Q("abx").onclick=()=>{A.mode=A.mode==="box"?"":"box",A.plc=null,A.mode&&Zt("\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27\u0E04\u0E25\u0E38\u0E21\u0E17\u0E2B\u0E32\u0E23\u0E17\u0E35\u0E48\u0E15\u0E49\u0E2D\u0E07\u0E01\u0E32\u0E23"),Yi(),Ge()}),Q("ach")&&(Q("ach").onclick=Pv),i.querySelectorAll("[data-g]").forEach(t=>{let e=0,n=0,s=+t.dataset.g;t.setAttribute("aria-pressed",A.grp[s].some(r=>q.byId.has(r))),t.onpointerdown=()=>{n=0,e=setTimeout(()=>{n=1,hd(s)},480)},t.onpointerup=()=>{clearTimeout(e),n||ud(s)},t.onpointerleave=()=>clearTimeout(e)})}var Eh=(i,t)=>[i[0]?`\u0E02\u0E49\u0E32\u0E27 ${i[0]}`:"",i[1]?`\u0E44\u0E21\u0E49 ${i[1]}`:""].filter(Boolean).join(" ")||"\u0E1F\u0E23\u0E35",Mr=i=>jn().r<i[0]||jn().w<i[1];function Ch(i,t,e,n,s){return`<button data-k="${i}" class="${n?"no":""}"><canvas width="156" height="87" data-p="${i}"></canvas>${t}<small>${e}</small>${s?`<em>${s}</em>`:""}</button>`}var Av=i=>{i.querySelectorAll("[data-p]").forEach(t=>{let e=jf.get(Y,t.dataset.p,Xn[jn().col]);e&&t.getContext("2d").drawImage(e,0,0,156,87)})};function Ge(){let i=Q("pan");if(!q||A.watch){i.hidden=!0;return}if(A.mode==="ch"&&!A.sel.size&&!A.bsel)return;A.mode==="ch"&&(A.mode="");let t=i.querySelector(".cards")?.scrollLeft||0,e=jn(),n="";if(A.plc)n=`<div class="hd keep"><span>\u0E27\u0E32\u0E07${kt[A.plc.k].n} <small>${A.plc.w||"\u0E25\u0E32\u0E01\u0E2B\u0E23\u0E37\u0E2D\u0E41\u0E15\u0E30\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E49\u0E32\u0E22\u0E15\u0E33\u0E41\u0E2B\u0E19\u0E48\u0E07"}</small></span></div><div class="row"><button id="pno">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01</button><button id="pok" class="go" ${A.plc.w?"disabled":""}>\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E15\u0E23\u0E07\u0E19\u0E35\u0E49</button></div>`;else if(A.sel.size){let a=Za(),c={};a.forEach(l=>c[l.k]=(c[l.k]||0)+1),n=`<div class="hd"><span>\u0E40\u0E25\u0E37\u0E2D\u0E01 ${a.length} \u0E2B\u0E19\u0E48\u0E27\u0E22${innerWidth>700?" <small>\u0E2A\u0E31\u0E48\u0E07\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E31\u0E48\u0E07\u0E15\u0E35\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22</small>":""}</span><button class="x" id="px">\u0E40\u0E25\u0E34\u0E01\u0E40\u0E25\u0E37\u0E2D\u0E01</button></div><div class="cards">${Object.keys(c).map(l=>Ch(l,bt[l].n,bt[l].d1.length>22?`${bt[l].hp} \u0E1E\u0E25\u0E31\u0E07`:bt[l].d1,0,c[l])).join("")}</div><div class="row" style="margin-top:7px;justify-content:flex-start;flex-wrap:wrap"><button id="phd">\u0E15\u0E31\u0E49\u0E07\u0E23\u0E31\u0E1A</button><button id="pna" aria-pressed="${!!A.noatk}">\u0E40\u0E14\u0E34\u0E19\u0E40\u0E25\u0E35\u0E48\u0E22\u0E07 \u0E44\u0E21\u0E48\u0E2A\u0E39\u0E49</button></div>`}else if(A.bsel){let a=q.byId.get(A.bsel);if(!a){i.hidden=!0;return}let c=kt[a.k],l=q.done(a);if(n=`<div class="hd"><span>${c.n} <small>${l?c.d1:"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E2A\u0E23\u0E49\u0E32\u0E07"}</small></span><button class="x" id="px">\u0E1B\u0E34\u0E14</button></div>`,!l)n+=`<div class="bar"><i style="width:${a.pg/c.t*100}%"></i></div>`;else{if(a.k==="hq"){let h=e.lv+1,u=Mo[h];n+=`<div class="row" style="flex-wrap:wrap;justify-content:flex-start">${e.up?`<div style="flex:1 1 100%">\u0E01\u0E33\u0E25\u0E31\u0E07\u0E22\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19 ${h}<div class="bar"><i style="width:${(1-e.up/u[2])*100}%"></i></div></div>`:u?`<button id="pup" class="go" ${Mr(u)?"disabled":""}>\u0E22\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19 ${h}<br><small>${Eh(u)}</small></button>`:"<span>\u0E02\u0E31\u0E49\u0E19\u0E2A\u0E39\u0E07\u0E2A\u0E38\u0E14\u0E41\u0E25\u0E49\u0E27</span>"}<button id="pe1" ${e.r<100?"disabled":""}>\u0E02\u0E49\u0E32\u0E27 100 \u0E41\u0E25\u0E01\u0E44\u0E21\u0E49 70</button><button id="pe2" ${e.w<100?"disabled":""}>\u0E44\u0E21\u0E49 100 \u0E41\u0E25\u0E01\u0E02\u0E49\u0E32\u0E27 70</button></div>`}if(c.tr){let h=q.pop(A.me),u=q.cap(A.me);n+=`<div class="cards">${c.tr.map(d=>{let f=bt[d],p=(f.lv||1)>e.lv;return Ch(d,f.n,p?`\u0E15\u0E49\u0E2D\u0E07\u0E02\u0E31\u0E49\u0E19 ${f.lv}`:h+f.pop>u?"\u0E04\u0E19\u0E40\u0E15\u0E47\u0E21":Eh(f.cost),p||Mr(f.cost)||h+f.pop>u,a.q.filter(x=>x===d).length||"")}).join("")}</div>`,n+='<div class="ft">',a.q.length&&(n+=`<div class="row" style="margin-top:7px"><span style="flex:1"><u>\u0E01\u0E33\u0E25\u0E31\u0E07\u0E1D\u0E36\u0E01${bt[a.q[0]].n}</u><div class="bar"><i style="width:${a.qt/bt[a.q[0]].t*100}%"></i></div></span><button id="pca">\u0E22\u0E01\u0E40\u0E25\u0E34\u0E01 1</button></div>`),n+=`<div class="row" style="margin-top:7px"><button id="pra" aria-pressed="${A.mode==="ra"}">${A.mode==="ra"?"\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E15\u0E31\u0E49\u0E07\u0E08\u0E38\u0E14\u0E23\u0E27\u0E21\u0E1E\u0E25":"\u0E15\u0E31\u0E49\u0E07\u0E08\u0E38\u0E14\u0E23\u0E27\u0E21\u0E1E\u0E25"}</button>`+(a.hp<c.hp-5?`<button id="pfx" ${e.w<30?"disabled":""}>\u0E0B\u0E48\u0E2D\u0E21 \u0E44\u0E21\u0E49 30</button>`:"")+"</div></div>"}else a.hp<c.hp-5&&(n+=`<button id="pfx" ${e.w<30?"disabled":""}>${a.fx?"\u0E01\u0E33\u0E25\u0E31\u0E07\u0E0B\u0E48\u0E2D\u0E21":"\u0E0B\u0E48\u0E2D\u0E21 \u0E44\u0E21\u0E49 30"}</button>`)}}else A.mode==="bd"&&(n=`<div class="hd"><span>\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E2D\u0E32\u0E04\u0E32\u0E23</span><button class="x" id="px">\u0E1B\u0E34\u0E14</button></div><div class="cards">${Object.keys(kt).filter(a=>a!=="hq").map(a=>{let c=kt[a],l=(c.lv||1)>e.lv,h=q.cnt(A.me,a);return Ch(a,c.n,l?`\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E02\u0E31\u0E49\u0E19 ${c.lv}`:Eh(c.cost),l||Mr(c.cost),h||"")}).join("")}</div>`);if(i.hidden=!n,!n)return;let s=i.scrollLeft;i.className=A.sel.size?"sel":"",i.innerHTML=n,i.scrollLeft=s,Av(i);let r=i.querySelector(".cards");r&&(r.scrollLeft=t);let o=(a,c)=>{let l=Q(a);l&&(l.onclick=()=>{it.fx("tick"),c()})};o("px",()=>{A.mode="",gn([],1)}),o("pno",()=>{A.plc=null,A.mode="bd",Ge()}),o("pok",cd),o("phd",()=>{cn({t:"st",u:[...A.sel],h:1}),Zt("\u0E15\u0E31\u0E49\u0E07\u0E23\u0E31\u0E1A\u0E2D\u0E22\u0E39\u0E48\u0E01\u0E31\u0E1A\u0E17\u0E35\u0E48")}),o("pna",()=>{A.noatk=!A.noatk,Ge()}),o("pup",()=>cn({t:"up"})),o("pe1",()=>cn({t:"ex",k:"r"})),o("pe2",()=>cn({t:"ex",k:"w"})),o("pca",()=>cn({t:"ca",b:A.bsel})),o("pfx",()=>cn({t:"fx",b:A.bsel})),o("pra",()=>{A.mode=A.mode==="ra"?"":"ra",Ge()}),i.querySelectorAll("[data-k]").forEach(a=>{let c=a.dataset.k;a.onclick=()=>{if(A.mode==="bd"){let l=kt[c];if((l.lv||1)>e.lv){Zt(`\u0E41\u0E15\u0E30\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32 \u0E41\u0E25\u0E49\u0E27\u0E22\u0E01\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19 ${l.lv} \u0E01\u0E48\u0E2D\u0E19`),it.fx("no");return}if(Mr(l.cost)){Zt(jn().r<l.cost[0]?"\u0E02\u0E49\u0E32\u0E27\u0E44\u0E21\u0E48\u0E1E\u0E2D":"\u0E44\u0E21\u0E49\u0E44\u0E21\u0E48\u0E1E\u0E2D"),it.fx("no");return}Zt(l.d1),_v(c)}else if(A.sel.size)gn(Za().filter(l=>l.k===c).map(l=>l.id));else{let l=bt[c];if((l.lv||1)>e.lv||Mr(l.cost)||q.pop(A.me)+l.pop>q.cap(A.me)){Zt((l.lv||1)>e.lv?`\u0E15\u0E49\u0E2D\u0E07\u0E22\u0E01\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E40\u0E1B\u0E47\u0E19\u0E02\u0E31\u0E49\u0E19 ${l.lv}`:Mr(l.cost)?jn().r<l.cost[0]?"\u0E02\u0E49\u0E32\u0E27\u0E44\u0E21\u0E48\u0E1E\u0E2D":"\u0E44\u0E21\u0E49\u0E44\u0E21\u0E48\u0E1E\u0E2D":"\u0E04\u0E19\u0E40\u0E15\u0E47\u0E21\u0E41\u0E25\u0E49\u0E27 \u0E2A\u0E23\u0E49\u0E32\u0E07\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27\u0E40\u0E1E\u0E34\u0E48\u0E21"),it.fx("no");return}cn({t:"tr",b:A.bsel,k:c,n:1}),it.fx("tick")}}})}Q("pan").addEventListener("pointerdown",()=>{A.pd=1});addEventListener("pointerup",()=>{A&&setTimeout(()=>{A&&(A.pd=0)},120)});addEventListener("pointercancel",()=>{A&&(A.pd=0)});var go=()=>{!q||A.net||(A.pz=!A.pz,Q("bpz").innerHTML=A.pz?mo.play:mo.pause,A.pz&&(Sr(),Zt("\u0E2B\u0E22\u0E38\u0E14\u0E40\u0E27\u0E25\u0E32\u0E41\u0E25\u0E49\u0E27 \u0E22\u0E31\u0E07\u0E2A\u0E31\u0E48\u0E07\u0E07\u0E32\u0E19\u0E44\u0E14\u0E49")))},en=null;function Ev(i){for(en.t+=i,Y.yaw=0,Y.cx=Math.sin(en.t*.05)*46-10,Y.cz=6+Math.cos(en.t*.037)*34,Y.zm=74,en.a+=i;en.a>hn;){en.a-=hn,en.s.over?en.s=fd():en.s.step();for(let t of en.s.ev)Y.event(t,en.s,-1)}Y.rings([]),Y.draw(en.s,i,en.a/hn,-1)}var fd=()=>{let i=wo({mode:"vs",map:"isle",seed:Math.random()*1e6|0,players:[{n:"",tm:0,ai:1,col:0,base:0},{n:"",tm:1,ai:1,col:1,base:3}]});for(let t=0;t<1500;t++)i.step();return Y.look={},i};function Mi(){if(it.play=0,Q("menu").hidden=!1,Q("sub").hidden=!0,!en||!Y.M||Y.M.id!=="isle"){let e=fd();Y.load(e.M,e),en={s:e,t:0,a:0}}else Y.look={},Y.ghost=[];let i=Yn.filter((e,n)=>ws[n]).length;Q("menu").innerHTML=`<div class="box"><h1>\u0E28\u0E36\u0E01\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32</h1><p>\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E04\u0E48\u0E32\u0E22 \u0E1D\u0E36\u0E01\u0E0A\u0E49\u0E32\u0E07\u0E28\u0E36\u0E01 \u0E04\u0E38\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33 \u0E23\u0E31\u0E01\u0E29\u0E32\u0E01\u0E23\u0E38\u0E07\u0E28\u0E23\u0E35\u0E2D\u0E22\u0E38\u0E18\u0E22\u0E32</p>${fv.map(e=>[e,Ka(e)]).filter(e=>e[1]).sort((e,n)=>n[1].at-e[1].at).map(([e,n])=>`<button class="cont" data-c="${e}"><b>\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D</b><span>${Ts(id(n))}<small>\u0E40\u0E25\u0E48\u0E19\u0E44\u0E1B\u0E41\u0E25\u0E49\u0E27 ${bs(n.s.t/10)}</small></span></button>`).join("")}<div class="m"><button class="go" id="m1">\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08<small>\u0E1C\u0E48\u0E32\u0E19\u0E41\u0E25\u0E49\u0E27 ${i} \u0E08\u0E32\u0E01 6</small></button><button id="m2">\u0E2A\u0E39\u0E49\u0E01\u0E31\u0E1A\u0E04\u0E2D\u0E21<small>3 \u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48 3 \u0E23\u0E30\u0E14\u0E31\u0E1A</small></button><button id="m3">\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E01\u0E23\u0E38\u0E07<small>\u0E15\u0E49\u0E32\u0E19\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01 12 \u0E23\u0E30\u0E25\u0E2D\u0E01</small></button><button id="m4">\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19<small>\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C 2 \u0E16\u0E36\u0E07 4 \u0E04\u0E19</small></button><button id="m5">\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19<small>\u0E1B\u0E38\u0E48\u0E21\u0E41\u0E25\u0E30\u0E17\u0E2B\u0E32\u0E23\u0E41\u0E01\u0E49\u0E17\u0E32\u0E07</small></button><button id="m6">\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32<small>\u0E20\u0E32\u0E1E\u0E41\u0E25\u0E30\u0E40\u0E2A\u0E35\u0E22\u0E07</small></button></div><button id="m7">\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E1B\u0E40\u0E01\u0E21\u0E27\u0E34\u0E48\u0E07\u0E40\u0E25\u0E48\u0E19\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32</button></div>`;let t=(e,n)=>Q(e).onclick=()=>{it.init(),it.fx("tick"),n()};Q("menu").querySelectorAll("[data-c]").forEach(e=>e.onclick=()=>Fh(e.dataset.c)),t("m1",pd),t("m2",()=>Ja("vs")),t("m3",()=>Ja("def")),t("m4",()=>xo()),t("m5",gd),t("m6",fo),t("m7",()=>location.href="index.html")}var Cs=(i,t,e=Mi)=>{Q("menu").hidden=!0;let n=Q("sub");n.hidden=!1,n.className="scr solid",n.innerHTML=`<div class="box"><div class="row"><h2>${i}</h2><button id="bk">\u0E01\u0E25\u0E31\u0E1A</button></div>${t}</div>`,n.scrollTop=0,Q("bk").onclick=()=>{it.fx("tick"),e()}},dd=i=>"\u2605".repeat(i)+"\u2606".repeat(3-i);function pd(){Cs("\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08",`<div class="mis">${Yn.map((i,t)=>`<button data-i="${t}" ${t&&!ws[t-1]?"disabled":""}><b>${t+1}</b><span>${i.n}<small>${i.b}</small></span><span class="st">${dd(ws[t]||0)}</span></button>`).join("")}</div>`),Q("sub").querySelectorAll("[data-i]").forEach(i=>i.onclick=()=>md(+i.dataset.i))}var md=i=>{it.init(),sd("mis",()=>yi({mode:"mis",mi:i,seed:Date.now()%1e6|0,players:[{n:"\u0E40\u0E23\u0E32",col:0}]}),pd)},Un=Object.assign({map:"isle",lv:0,n:1,ally:0},br("vs",{}));function Ja(i){let t=i==="def",e=Cr;Cs(t?"\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E01\u0E23\u0E38\u0E07":"\u0E2A\u0E39\u0E49\u0E01\u0E31\u0E1A\u0E04\u0E2D\u0E21",`${t?"<p>\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E22\u0E01\u0E21\u0E32\u0E17\u0E38\u0E01\u0E17\u0E34\u0E28 \u0E15\u0E49\u0E32\u0E19\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A 12 \u0E23\u0E30\u0E25\u0E2D\u0E01</p>":`<b>\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48</b><div class="opt" id="o1">${Object.keys(e).map(s=>`<button data-v="${s}" aria-pressed="${Un.map===s}">${e[s].n}<small>${e[s].d}</small></button>`).join("")}</div><b>\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01</b><div class="opt" id="o3">${[1,2,3].map(s=>`<button data-v="${s}" aria-pressed="${Un.n===s}">${s} \u0E17\u0E31\u0E1E</button>`).join("")}</div>`}<b>\u0E04\u0E27\u0E32\u0E21\u0E22\u0E32\u0E01</b><div class="opt" id="o2">${Qi.map((s,r)=>`<button data-v="${r}" aria-pressed="${Un.lv===r}">${s.n}<small>${["\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E01\u0E31\u0E1A\u0E40\u0E14\u0E47\u0E01\u0E41\u0E25\u0E30\u0E04\u0E19\u0E40\u0E1E\u0E34\u0E48\u0E07\u0E40\u0E23\u0E34\u0E48\u0E21","\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E23\u0E39\u0E49\u0E08\u0E31\u0E01\u0E41\u0E01\u0E49\u0E17\u0E32\u0E07","\u0E40\u0E23\u0E47\u0E27\u0E41\u0E25\u0E30\u0E14\u0E38"][r]}</small></button>`).join("")}</div><button class="go" id="gg">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E28\u0E36\u0E01</button>`);let n=(s,r,o)=>Q(s)&&Q(s).querySelectorAll("button").forEach(a=>a.onclick=()=>{Un[r]=o?+a.dataset.v:a.dataset.v,qi("vs",Un),it.fx("tick");let c=Q("sub").scrollTop;Ja(i),Q("sub").scrollTop=c});n("o1","map"),n("o2","lv",1),n("o3","n",1),Q("gg").onclick=()=>sd(i,()=>{it.init();let s=Date.now()%1e6|0;if(t){yi({mode:"def",lv:Un.lv,seed:s,players:[{n:"\u0E40\u0E23\u0E32",col:0}]});return}let r=Un.map==="isle"?[0,3,4,5]:Un.map==="banks"?Un.n===1?[0,1]:[0,1,3,2]:[0,1,2,3];yi({mode:"vs",map:Un.map,seed:s,players:[{n:"\u0E40\u0E23\u0E32",tm:0,col:0,base:r[0]},...Array.from({length:Un.n},(o,a)=>({n:"\u0E17\u0E31\u0E1E"+Jf[a+1],tm:1,ai:Un.lv,col:a+1,base:r[a+1]}))]})},()=>Ja(i))}function gd(){let i=[["\u0E2A\u0E31\u0E48\u0E07\u0E17\u0E2B\u0E32\u0E23",Ss?"\u0E41\u0E15\u0E30\u0E17\u0E2B\u0E32\u0E23\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E39\u0E48 \u0E41\u0E15\u0E30\u0E0B\u0E49\u0E33\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E37\u0E2D\u0E01\u0E04\u0E19\u0E40\u0E14\u0E35\u0E22\u0E27 \u0E41\u0E25\u0E49\u0E27\u0E41\u0E15\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19 \u0E41\u0E15\u0E30\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E15\u0E35":"\u0E25\u0E32\u0E01\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E04\u0E25\u0E38\u0E21\u0E17\u0E2B\u0E32\u0E23 \u0E04\u0E25\u0E34\u0E01\u0E02\u0E27\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E14\u0E34\u0E19\u0E2B\u0E23\u0E37\u0E2D\u0E15\u0E35"],["\u0E14\u0E39\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48",Ss?"\u0E25\u0E32\u0E01\u0E19\u0E34\u0E49\u0E27\u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E20\u0E32\u0E1E \u0E43\u0E0A\u0E49\u0E2A\u0E2D\u0E07\u0E19\u0E34\u0E49\u0E27\u0E0B\u0E39\u0E21\u0E41\u0E25\u0E30\u0E1A\u0E34\u0E14\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19\u0E14\u0E39\u0E23\u0E2D\u0E1A\u0E46 \u0E41\u0E15\u0E30\u0E40\u0E02\u0E47\u0E21\u0E17\u0E34\u0E28\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E17\u0E34\u0E28\u0E40\u0E14\u0E34\u0E21 \u0E41\u0E15\u0E30\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E25\u0E47\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E44\u0E1B\u0E17\u0E35\u0E48\u0E19\u0E31\u0E48\u0E19":"\u0E1B\u0E38\u0E48\u0E21\u0E25\u0E39\u0E01\u0E28\u0E23\u0E2B\u0E23\u0E37\u0E2D WASD \u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19 \u0E25\u0E49\u0E2D\u0E40\u0E21\u0E32\u0E2A\u0E4C\u0E0B\u0E39\u0E21 Q \u0E01\u0E31\u0E1A E \u0E2B\u0E23\u0E37\u0E2D\u0E01\u0E14\u0E25\u0E49\u0E2D\u0E41\u0E25\u0E49\u0E27\u0E25\u0E32\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2B\u0E21\u0E38\u0E19"],["\u0E2B\u0E32\u0E40\u0E2A\u0E1A\u0E35\u0E22\u0E07","\u0E43\u0E2B\u0E49\u0E17\u0E2B\u0E32\u0E23\u0E22\u0E37\u0E19\u0E43\u0E01\u0E25\u0E49\u0E40\u0E2A\u0E32\u0E18\u0E07 5 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E22\u0E36\u0E14 \u0E17\u0E38\u0E48\u0E07\u0E19\u0E32\u0E44\u0E14\u0E49\u0E02\u0E49\u0E32\u0E27 \u0E25\u0E32\u0E19\u0E44\u0E21\u0E49\u0E44\u0E14\u0E49\u0E44\u0E21\u0E49 \u0E0A\u0E49\u0E32\u0E07 \u0E1B\u0E37\u0E19 \u0E41\u0E25\u0E30\u0E40\u0E23\u0E37\u0E2D\u0E22\u0E36\u0E14\u0E18\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49"],["\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E04\u0E48\u0E32\u0E22","\u0E40\u0E23\u0E34\u0E48\u0E21\u0E08\u0E32\u0E01\u0E42\u0E23\u0E07\u0E1D\u0E36\u0E01\u0E17\u0E2B\u0E32\u0E23\u0E41\u0E25\u0E30\u0E22\u0E38\u0E49\u0E07\u0E02\u0E49\u0E32\u0E27 \u0E41\u0E25\u0E49\u0E27\u0E22\u0E01\u0E02\u0E31\u0E49\u0E19\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E1B\u0E25\u0E14\u0E0A\u0E49\u0E32\u0E07 \u0E40\u0E23\u0E37\u0E2D \u0E41\u0E25\u0E30\u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48"],["\u0E41\u0E01\u0E49\u0E17\u0E32\u0E07","\u0E2B\u0E2D\u0E01\u0E0A\u0E19\u0E30\u0E0A\u0E49\u0E32\u0E07\u0E41\u0E25\u0E30\u0E21\u0E49\u0E32 \u0E14\u0E32\u0E1A\u0E0A\u0E19\u0E30\u0E2B\u0E2D\u0E01 \u0E21\u0E49\u0E32\u0E0A\u0E19\u0E30\u0E18\u0E19\u0E39\u0E41\u0E25\u0E30\u0E1B\u0E37\u0E19 \u0E0A\u0E49\u0E32\u0E07\u0E0A\u0E19\u0E30\u0E14\u0E32\u0E1A \u0E1B\u0E37\u0E19\u0E43\u0E2B\u0E0D\u0E48\u0E23\u0E37\u0E49\u0E2D\u0E04\u0E48\u0E32\u0E22"],["\u0E24\u0E14\u0E39\u0E19\u0E49\u0E33","\u0E2B\u0E19\u0E49\u0E32\u0E19\u0E49\u0E33\u0E2B\u0E25\u0E32\u0E01\u0E17\u0E38\u0E48\u0E07\u0E19\u0E32\u0E08\u0E21\u0E19\u0E49\u0E33 \u0E17\u0E2B\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E0A\u0E49\u0E32\u0E21\u0E32\u0E01 \u0E43\u0E2B\u0E49\u0E43\u0E0A\u0E49\u0E16\u0E19\u0E19 \u0E0A\u0E49\u0E32\u0E07 \u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E23\u0E37\u0E2D"],["\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E01\u0E21","\u0E40\u0E01\u0E21\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E40\u0E2D\u0E07\u0E17\u0E38\u0E01 10 \u0E27\u0E34\u0E19\u0E32\u0E17\u0E35\u0E41\u0E25\u0E30\u0E15\u0E2D\u0E19\u0E1B\u0E34\u0E14 \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E01\u0E14\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D\u0E17\u0E35\u0E48\u0E2B\u0E19\u0E49\u0E32\u0E41\u0E23\u0E01\u0E44\u0E14\u0E49 \u0E40\u0E01\u0E47\u0E1A\u0E43\u0E19\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49 \u0E44\u0E21\u0E48\u0E15\u0E49\u0E2D\u0E07 login \u0E2D\u0E22\u0E48\u0E32\u0E25\u0E49\u0E32\u0E07\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E40\u0E27\u0E47\u0E1A"],["\u0E0A\u0E19\u0E30","\u0E23\u0E37\u0E49\u0E2D\u0E1E\u0E25\u0E31\u0E1A\u0E1E\u0E25\u0E32\u0E02\u0E2D\u0E07\u0E2D\u0E35\u0E01\u0E1D\u0E48\u0E32\u0E22 \u0E17\u0E2B\u0E32\u0E23\u0E17\u0E35\u0E48\u0E41\u0E1E\u0E49\u0E08\u0E30\u0E16\u0E2D\u0E22\u0E01\u0E25\u0E31\u0E1A\u0E1A\u0E49\u0E32\u0E19 \u0E44\u0E21\u0E48\u0E21\u0E35\u0E43\u0E04\u0E23\u0E40\u0E2A\u0E35\u0E22\u0E0A\u0E35\u0E27\u0E34\u0E15"],...Ss?[]:[["\u0E41\u0E1B\u0E49\u0E19\u0E1E\u0E34\u0E21\u0E1E\u0E4C","Space \u0E2B\u0E22\u0E38\u0E14\u0E04\u0E34\u0E14 B \u0E2A\u0E23\u0E49\u0E32\u0E07 F \u0E17\u0E31\u0E49\u0E07\u0E01\u0E2D\u0E07\u0E17\u0E31\u0E1E H \u0E15\u0E31\u0E49\u0E07\u0E23\u0E31\u0E1A Ctrl+1 \u0E16\u0E36\u0E07 3 \u0E08\u0E31\u0E14\u0E01\u0E2D\u0E07"]]];Cs("\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19",`<div class="how">${i.map(t=>`<div><b>${t[0]}</b><p>${t[1]}</p></div>`).join("")}</div>`,q?_o:Mi)}function fo(){Cs("\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32",`<b>\u0E04\u0E38\u0E13\u0E20\u0E32\u0E1E\u0E20\u0E32\u0E1E</b><div class="opt" id="s1">${[["\u0E1B\u0E23\u0E30\u0E2B\u0E22\u0E31\u0E14","\u0E25\u0E37\u0E48\u0E19\u0E1A\u0E19\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E23\u0E38\u0E48\u0E19\u0E40\u0E01\u0E48\u0E32"],["\u0E01\u0E25\u0E32\u0E07","\u0E40\u0E2B\u0E21\u0E32\u0E30\u0E01\u0E31\u0E1A\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E2A\u0E48\u0E27\u0E19\u0E43\u0E2B\u0E0D\u0E48"],["\u0E2A\u0E27\u0E22","\u0E04\u0E2D\u0E21\u0E41\u0E25\u0E30\u0E21\u0E37\u0E2D\u0E16\u0E37\u0E2D\u0E41\u0E23\u0E07"]].map((t,e)=>`<button data-v="${e}" aria-pressed="${Ae.q===e}">${t[0]}<small>${t[1]}</small></button>`).join("")}</div><b>\u0E40\u0E2A\u0E35\u0E22\u0E07</b><div class="opt"><button id="s2" aria-pressed="${Ae.snd}">\u0E40\u0E2A\u0E35\u0E22\u0E07\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14</button><button id="s3" aria-pressed="${Ae.mus}">\u0E14\u0E19\u0E15\u0E23\u0E35</button></div>`,q?_o:Mi),Q("s1").querySelectorAll("button").forEach(t=>t.onclick=()=>{Ae.q=+t.dataset.v,qi("set",Ae),q?(fo(),Zt("\u0E20\u0E32\u0E1E\u0E43\u0E2B\u0E21\u0E48\u0E08\u0E30\u0E43\u0E0A\u0E49\u0E15\u0E2D\u0E19\u0E40\u0E23\u0E34\u0E48\u0E21\u0E40\u0E01\u0E21\u0E2B\u0E19\u0E49\u0E32")):location.reload()}),Q("s2").onclick=()=>{Ae.snd=!Ae.snd,it.set(Ae.snd),qi("set",Ae),fo()},Q("s3").onclick=()=>{Ae.mus=it.mus=!Ae.mus,qi("set",Ae),fo()}}function _o(){if(!q)return Mi();let i=A.net;!i&&!A.pz&&go(),Q("sub").hidden=!1,Q("sub").className="scr",Q("sub").innerHTML=`<div class="box" style="max-width:420px;margin-top:12vh"><h2>${i?"\u0E40\u0E21\u0E19\u0E39":"\u0E2B\u0E22\u0E38\u0E14\u0E1E\u0E31\u0E01"}</h2><button class="go" id="q1">\u0E40\u0E25\u0E48\u0E19\u0E15\u0E48\u0E2D</button><button id="q2">\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19</button><button id="q3">\u0E15\u0E31\u0E49\u0E07\u0E04\u0E48\u0E32</button>${i?"":'<button id="q5">\u0E40\u0E23\u0E34\u0E48\u0E21\u0E43\u0E2B\u0E21\u0E48</button>'}<button id="q4">${i?"\u0E2D\u0E2D\u0E01\u0E08\u0E32\u0E01\u0E2B\u0E49\u0E2D\u0E07":"\u0E1A\u0E31\u0E19\u0E17\u0E36\u0E01\u0E41\u0E25\u0E49\u0E27\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E19\u0E39"}</button></div>`,Q("q1").onclick=()=>{Q("sub").hidden=!0,!i&&A.pz&&go()},Q("q2").onclick=gd,Q("q3").onclick=fo,Q("q4").onclick=kh,Q("q5")&&(Q("q5").onclick=()=>yi({...A.cfg,seed:Date.now()%1e6|0}))}Q("bmn").innerHTML=mo.menu;Q("bpz").innerHTML=mo.pause;Q("bmn").onclick=_o;Q("bpz").onclick=go;Q("cmp").onclick=()=>{A&&(A.yT=0,it.fx("tick"))};function xd(){if(!A||!q||!q.over)return;let i=jn(),t=q.over.tm===i.tm,e=A.cfg,n=e.mode==="mis",s=n?Yn[e.mi]:null,r=0;if(it.fx(t?"win":"lose"),Q("hud").hidden=!0,n&&t){let o=q.B.find(a=>a.o===A.me&&a.k==="hq");r=1+(o&&o.hp>kt.hq.hp*.7?1:0)+(i.ret<=i.mk*.6+4?1:0),ws[e.mi]=Math.max(ws[e.mi]||0,r),qi("prg",ws)}Q("sub").hidden=!1,Q("sub").className="scr",Q("sub").innerHTML=`<div class="box" style="margin-top:5vh"><h1 style="font-size:46px">${t?"\u0E0A\u0E19\u0E30\u0E28\u0E36\u0E01":q.over.tm<0?"\u0E40\u0E2A\u0E21\u0E2D":"\u0E41\u0E1E\u0E49\u0E28\u0E36\u0E01"}</h1>${n?`<p class="st" style="font-size:34px">${t?dd(r):""}</p>`:""}<p>\u0E43\u0E0A\u0E49\u0E40\u0E27\u0E25\u0E32 ${bs(q.over.t/10)}${e.mode==="def"?` \u0E15\u0E49\u0E32\u0E19\u0E44\u0E14\u0E49 ${q.X.w} \u0E23\u0E30\u0E25\u0E2D\u0E01`:""}</p><table><tr><th>\u0E17\u0E31\u0E1E</th><th>\u0E1D\u0E36\u0E01</th><th>\u0E44\u0E25\u0E48\u0E02\u0E49\u0E32\u0E28\u0E36\u0E01</th><th>\u0E16\u0E2D\u0E22\u0E01\u0E25\u0E31\u0E1A</th></tr>${q.P.filter(o=>!o.nat).map(o=>`<tr><td style="color:${o.i===A.me?"#ffd76a":""}">${Ts(o.n||"\u0E40\u0E23\u0E32")}</td><td>${o.mk}</td><td>${o.kil}</td><td>${o.ret}</td></tr>`).join("")}</table>${s?`<div class="know"><b>\u0E40\u0E01\u0E23\u0E47\u0E14\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32</b><p>${s.know}</p><p>\u0E17\u0E35\u0E48\u0E21\u0E32 <a href="${s.url}" target="_blank" rel="noopener">${s.src}</a></p></div>`:""}<div class="opt">${n&&t&&e.mi<5?'<button class="go" id="r1">\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E15\u0E48\u0E2D\u0E44\u0E1B</button>':""}${A.net?"":`<button id="r2" ${t&&n?"":'class="go"'}>\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07</button>`}<button id="r3">\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E21\u0E19\u0E39</button></div></div>`,Q("r1")&&(Q("r1").onclick=()=>md(e.mi+1)),Q("r2")&&(Q("r2").onclick=()=>yi({...e,seed:Date.now()%1e6|0})),Q("r3").onclick=kh}var $a=["\u0E02\u0E38\u0E19\u0E1E\u0E25\u0E0A\u0E49\u0E32\u0E07\u0E40\u0E1C\u0E37\u0E2D\u0E01","\u0E2B\u0E21\u0E37\u0E48\u0E19\u0E2B\u0E32\u0E0D","\u0E41\u0E21\u0E48\u0E17\u0E31\u0E1E\u0E2B\u0E0D\u0E34\u0E07","\u0E02\u0E38\u0E19\u0E28\u0E36\u0E01\u0E1A\u0E32\u0E07\u0E01\u0E30\u0E08\u0E30","\u0E19\u0E32\u0E22\u0E01\u0E2D\u0E07\u0E40\u0E23\u0E37\u0E2D","\u0E1E\u0E23\u0E32\u0E19\u0E17\u0E38\u0E48\u0E07\u0E2B\u0E31\u0E19\u0E15\u0E23\u0E32","\u0E02\u0E38\u0E19\u0E14\u0E32\u0E1A\u0E17\u0E2D\u0E07","\u0E2B\u0E25\u0E27\u0E07\u0E21\u0E49\u0E32\u0E40\u0E23\u0E47\u0E27","\u0E04\u0E23\u0E39\u0E21\u0E27\u0E22\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32","\u0E40\u0E08\u0E49\u0E32\u0E17\u0E48\u0E32\u0E1B\u0E49\u0E2D\u0E21\u0E40\u0E1E\u0E0A\u0E23","\u0E0A\u0E32\u0E27\u0E1A\u0E49\u0E32\u0E19\u0E42\u0E1E\u0E18\u0E34\u0E4C","\u0E19\u0E31\u0E01\u0E18\u0E19\u0E39\u0E25\u0E1E\u0E1A\u0E38\u0E23\u0E35"],_d=["\u0E2A\u0E27\u0E31\u0E2A\u0E14\u0E35","\u0E0A\u0E48\u0E27\u0E22\u0E14\u0E49\u0E27\u0E22","\u0E09\u0E31\u0E19\u0E08\u0E30\u0E1A\u0E38\u0E01","\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E04\u0E48\u0E32\u0E22\u0E01\u0E48\u0E2D\u0E19","\u0E44\u0E1B\u0E22\u0E36\u0E14\u0E18\u0E07\u0E01\u0E31\u0E19","\u0E40\u0E01\u0E48\u0E07\u0E21\u0E32\u0E01","\u0E23\u0E2D\u0E41\u0E1B\u0E4A\u0E1A\u0E19\u0E30","\u0E40\u0E25\u0E48\u0E19\u0E2A\u0E19\u0E38\u0E01\u0E21\u0E32\u0E01"],Cv=async()=>{let i=new yr(po,{});try{return await i.open(),i.close(),!0}catch{return!1}};function xo(i){(!Ae.nick||!$a.includes(Ae.nick))&&(Ae.nick=$a[Math.random()*$a.length|0]);let t=!po||po.startsWith("__");if(Cs("\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19",t?"<p>\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E15\u0E31\u0E49\u0E07\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E40\u0E25\u0E48\u0E19\u0E2D\u0E2D\u0E19\u0E44\u0E25\u0E19\u0E4C \u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E19\u0E35\u0E49\u0E40\u0E25\u0E48\u0E19\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08\u0E2B\u0E23\u0E37\u0E2D\u0E2A\u0E39\u0E49\u0E01\u0E31\u0E1A\u0E04\u0E2D\u0E21\u0E44\u0E14\u0E49\u0E15\u0E32\u0E21\u0E1B\u0E01\u0E15\u0E34</p>":`<b>\u0E09\u0E32\u0E22\u0E32</b><select id="nk">${$a.map(r=>`<option ${r===Ae.nick?"selected":""}>${r}</option>`).join("")}</select><button class="go" id="n1">\u0E15\u0E31\u0E49\u0E07\u0E2B\u0E49\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48</button><b>\u0E2B\u0E23\u0E37\u0E2D\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19</b><div class="row"><input id="cd" inputmode="numeric" maxlength="4" placeholder="\u0E23\u0E2B\u0E31\u0E2A\u0E2B\u0E49\u0E2D\u0E07 4 \u0E15\u0E31\u0E27" autocomplete="off"><button id="n2" style="white-space:nowrap">\u0E40\u0E02\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07</button></div><p id="ne">\u0E01\u0E33\u0E25\u0E31\u0E07\u0E40\u0E0A\u0E47\u0E01\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C</p>`),t)return;let e=Q("n1"),n=Q("n2");e.disabled=n.disabled=!0,Cv().then(r=>{!Q("n1")||Q("n1")!==e||(e.disabled=n.disabled=!r,Q("ne").textContent=r?"\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E25\u0E48\u0E19":"\u0E2B\u0E49\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E22\u0E31\u0E07\u0E44\u0E21\u0E48\u0E40\u0E1B\u0E34\u0E14\u0E15\u0E2D\u0E19\u0E19\u0E35\u0E49 \u0E40\u0E25\u0E48\u0E19\u0E20\u0E32\u0E23\u0E01\u0E34\u0E08 \u0E2A\u0E39\u0E49\u0E01\u0E31\u0E1A\u0E04\u0E2D\u0E21 \u0E2B\u0E23\u0E37\u0E2D\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E01\u0E23\u0E38\u0E07\u0E44\u0E1B\u0E01\u0E48\u0E2D\u0E19\u0E44\u0E14\u0E49",r&&i&&(Q("cd").value=i,lo({m:"join",code:i})))}),Q("nk").onchange=r=>{Ae.nick=r.target.value,qi("set",Ae)},Q("n1").onclick=()=>lo({m:"new"}),Q("n2").onclick=()=>{let r=Q("cd").value.trim();if(!/^\d{4}$/.test(r)){Q("ne").textContent="\u0E43\u0E2A\u0E48\u0E15\u0E31\u0E27\u0E40\u0E25\u0E02 4 \u0E15\u0E31\u0E27";return}lo({m:"join",code:r})};let s=br("rj",null);if(s&&Date.now()-s.t<6e5){let r=hv("<button>\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E40\u0E01\u0E21\u0E17\u0E35\u0E48\u0E04\u0E49\u0E32\u0E07\u0E2D\u0E22\u0E39\u0E48</button>");r.onclick=()=>lo({m:"re",tok:s.k}),Q("ne").after(r)}}async function lo(i){Q("ne").textContent="\u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E48\u0E2D\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C",Se&&Se.close(),Se=new yr(po,{room:t=>{As=t,Iv()},err:t=>{Q("ne")?Q("ne").textContent=t.t:Zt(t.t),t.x&&(Se&&Se.close(),Se=null)},start:t=>{qi("rj",{k:t.tok,t:Date.now()}),yi(t.cfg,{me:t.you,net:1})},k:t=>{if(A&&A.net){if(A.need&&t.t<=A.need)return;A.kq.push(t)}},full:t=>{let e=()=>{!A||!q||(q.load(t.s),A.kq=A.kq.filter(n=>n.t>q.t),Y.look={})};t.cfg?(qi("rj",{k:t.tok,t:Date.now()}),yi(t.cfg,{me:t.you,net:1,ready:e})):e()},say:t=>{let e=q&&q.P[t.o];Zt(`${e?e.n:""}: ${_d[t.i]||""}`),it.fx("ok")},left:t=>{Zt(`${t.n} \u0E2B\u0E25\u0E38\u0E14\u0E2D\u0E2D\u0E01\u0E44\u0E1B ${t.ai?"\u0E04\u0E2D\u0E21\u0E40\u0E25\u0E48\u0E19\u0E41\u0E17\u0E19\u0E43\u0E2B\u0E49":"\u0E23\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E40\u0E02\u0E49\u0E32\u0E21\u0E32"}`)},back:t=>Zt(`${t.n} \u0E01\u0E25\u0E31\u0E1A\u0E21\u0E32\u0E41\u0E25\u0E49\u0E27`),drop:()=>{q&&A.net&&!q.over?Rv():As&&(As=null,xo(),Q("ne").textContent="\u0E2B\u0E25\u0E38\u0E14\u0E08\u0E32\u0E01\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C")}});try{await Se.open(),Se.send({...i,n:Ae.nick,v:"04b1d814"})}catch{Se=null,Q("ne")&&(Q("ne").textContent="\u0E15\u0E48\u0E2D\u0E40\u0E0B\u0E34\u0E23\u0E4C\u0E1F\u0E40\u0E27\u0E2D\u0E23\u0E4C\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E17\u0E35\u0E48\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E32\u0E08\u0E1B\u0E34\u0E14\u0E2D\u0E22\u0E39\u0E48 \u0E25\u0E2D\u0E07\u0E43\u0E2B\u0E21\u0E48\u0E2D\u0E35\u0E01\u0E04\u0E23\u0E31\u0E49\u0E07")}}async function Rv(){let i=br("rj",null);Zt("\u0E2A\u0E31\u0E0D\u0E0D\u0E32\u0E13\u0E2B\u0E25\u0E38\u0E14 \u0E01\u0E33\u0E25\u0E31\u0E07\u0E15\u0E48\u0E2D\u0E43\u0E2B\u0E21\u0E48");for(let t=0;t<8&&q;t++){if(await new Promise(s=>setTimeout(s,1500)),!q)return;let e=Se&&Se.h;if(!e||!i)break;let n=new yr(po,e);try{await n.open(),Se=n,n.send({m:"re",tok:i.k,n:Ae.nick,v:"04b1d814"});return}catch{}}q&&Zt("\u0E15\u0E48\u0E2D\u0E01\u0E25\u0E31\u0E1A\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E2D\u0E2D\u0E01\u0E41\u0E25\u0E49\u0E27\u0E40\u0E02\u0E49\u0E32\u0E43\u0E2B\u0E21\u0E48\u0E08\u0E32\u0E01\u0E40\u0E21\u0E19\u0E39\u0E40\u0E25\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19")}function Iv(){let i=As,t=i.host===i.you,e=i.cfg,n=Cr;Cs("\u0E2B\u0E49\u0E2D\u0E07\u0E02\u0E2D\u0E07\u0E40\u0E23\u0E32",`<p style="text-align:center">\u0E1A\u0E2D\u0E01\u0E23\u0E2B\u0E31\u0E2A\u0E19\u0E35\u0E49\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19</p><div class="code">${Ts(i.code)}</div><button id="lk" class="go">\u0E2A\u0E48\u0E07\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E0A\u0E27\u0E19\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19</button>${i.players.map((r,o)=>`<div class="pl"><i style="background:${Xn[o]}"></i><span style="flex:1"> ${Ts(r.n)}${o===i.you?" (\u0E40\u0E23\u0E32)":""}${r.off?" \u0E2B\u0E25\u0E38\u0E14":""}</span><span>${e.mode==="def"?"\u0E23\u0E48\u0E27\u0E21\u0E17\u0E31\u0E1E":e.mode==="team"?"\u0E1D\u0E48\u0E32\u0E22 "+(o%2+1):""}</span></div>`).join("")}${Array.from({length:e.bots},(r,o)=>`<div class="pl"><i style="background:${Xn[i.players.length+o]}"></i><span style="flex:1">\u0E04\u0E2D\u0E21 ${Qi[e.lv].n}</span></div>`).join("")}<b>\u0E27\u0E34\u0E18\u0E35\u0E40\u0E25\u0E48\u0E19</b><div class="opt" id="l1">${[["def","\u0E0A\u0E48\u0E27\u0E22\u0E01\u0E31\u0E19\u0E1B\u0E49\u0E2D\u0E07\u0E01\u0E31\u0E19\u0E01\u0E23\u0E38\u0E07","1 \u0E16\u0E36\u0E07 3 \u0E04\u0E19"],["ffa","\u0E15\u0E48\u0E32\u0E07\u0E04\u0E19\u0E15\u0E48\u0E32\u0E07\u0E23\u0E1A","2 \u0E16\u0E36\u0E07 4 \u0E17\u0E31\u0E1E"],["team","\u0E41\u0E1A\u0E48\u0E07\u0E1D\u0E48\u0E32\u0E22 2 \u0E15\u0E48\u0E2D 2","4 \u0E17\u0E31\u0E1E"]].map(r=>`<button data-v="${r[0]}" aria-pressed="${e.mode===r[0]}" ${t?"":"disabled"}>${r[1]}<small>${r[2]}</small></button>`).join("")}</div>${e.mode==="def"?"":`<b>\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48</b><div class="opt" id="l2">${["banks","four"].map(r=>`<button data-v="${r}" aria-pressed="${e.map===r}" ${t?"":"disabled"}>${n[r].n}</button>`).join("")}</div><b>\u0E40\u0E1E\u0E34\u0E48\u0E21\u0E04\u0E2D\u0E21\u0E43\u0E2B\u0E49\u0E04\u0E23\u0E1A</b><div class="opt" id="l4">${[0,1,2,3].map(r=>`<button data-v="${r}" aria-pressed="${e.bots===r}" ${t&&i.players.length+r<=4?"":"disabled"}>${r}</button>`).join("")}</div>`}<b>\u0E04\u0E27\u0E32\u0E21\u0E22\u0E32\u0E01</b><div class="opt" id="l3">${Qi.map((r,o)=>`<button data-v="${o}" aria-pressed="${e.lv===o}" ${t?"":"disabled"}>${r.n}</button>`).join("")}</div>${t?`<button class="go" id="lg" ${i.can?"":"disabled"}>${i.can?"\u0E40\u0E23\u0E34\u0E48\u0E21\u0E28\u0E36\u0E01":Ts(i.why)}</button>`:"<p>\u0E23\u0E2D\u0E2B\u0E31\u0E27\u0E2B\u0E19\u0E49\u0E32\u0E2B\u0E49\u0E2D\u0E07\u0E01\u0E14\u0E40\u0E23\u0E34\u0E48\u0E21</p>"}`,()=>{Se&&Se.close(),Se=null,As=null,xo()}),Q("lk").onclick=async()=>{let r=new URL(location.href.split(/[?#]/)[0]);ho&&r.searchParams.set("srv",ho),r.searchParams.set("room",i.code);let o=r.href;try{if(navigator.share){await navigator.share({title:"\u0E28\u0E36\u0E01\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32",text:`\u0E21\u0E32\u0E40\u0E25\u0E48\u0E19\u0E28\u0E36\u0E01\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19 \u0E23\u0E2B\u0E31\u0E2A\u0E2B\u0E49\u0E2D\u0E07 ${i.code}`,url:o});return}}catch(a){if(a.name==="AbortError")return}try{await navigator.clipboard.writeText(o),Q("lk").textContent="\u0E04\u0E31\u0E14\u0E25\u0E2D\u0E01\u0E25\u0E34\u0E07\u0E01\u0E4C\u0E41\u0E25\u0E49\u0E27 \u0E2A\u0E48\u0E07\u0E43\u0E2B\u0E49\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E14\u0E49\u0E40\u0E25\u0E22"}catch{Q("lk").textContent=o}};let s=(r,o,a)=>Q(r)&&Q(r).querySelectorAll("button").forEach(c=>c.onclick=()=>{it.fx("tick"),Se.send({m:"set",k:o,v:a?+c.dataset.v:c.dataset.v})});s("l1","mode"),s("l2","map"),s("l3","lv",1),s("l4","bots",1),Q("lg")&&(Q("lg").onclick=()=>Se.send({m:"go"}))}function Pv(){let i=Q("pan");gn([],1),A.mode="ch",i.hidden=!1,i.innerHTML=`<div class="hd"><span>\u0E2A\u0E48\u0E07\u0E02\u0E49\u0E2D\u0E04\u0E27\u0E32\u0E21</span><button class="x" id="px">\u0E1B\u0E34\u0E14</button></div><div class="opt">${_d.map((t,e)=>`<button data-s="${e}">${t}</button>`).join("")}</div>`,Q("px").onclick=()=>{A.mode="",Ge()},i.querySelectorAll("[data-s]").forEach(t=>t.onclick=()=>{Se.send({m:"say",i:+t.dataset.s}),A.mode="",Ge()})}addEventListener("resize",()=>{Y&&(Y.sz(),Bh())});addEventListener("pagehide",Sr);document.addEventListener("visibilitychange",()=>{document.hidden&&Sr(),document.hidden&&q&&!A.net&&!A.pz&&!A.end&&_o(),Ih=performance.now()});document.addEventListener("gesturestart",i=>i.preventDefault());setTimeout(()=>{try{Y=new Wa(Q("gl"),Ae.q)}catch{Q("ldt").textContent="\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E19\u0E35\u0E49\u0E40\u0E1B\u0E34\u0E14\u0E20\u0E32\u0E1E 3 \u0E21\u0E34\u0E15\u0E34\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49 \u0E25\u0E2D\u0E07\u0E40\u0E1A\u0E23\u0E32\u0E27\u0E4C\u0E40\u0E0B\u0E2D\u0E23\u0E4C\u0E23\u0E38\u0E48\u0E19\u0E43\u0E2B\u0E21\u0E48\u0E01\u0E27\u0E48\u0E32\u0E19\u0E35\u0E49";return}it.set(Ae.snd),it.mus=Ae.mus,Bh(),Mi(),Q("load").hidden=!0,requestAnimationFrame(Ph);{let i=new URLSearchParams(location.search).get("room");if(/^\d{4}$/.test(i||"")){try{let t=new URL(location.href);t.searchParams.delete("room"),history.replaceState(null,"",t)}catch{}xo(i)}}window.SK={get sim(){return q},get G(){return A},get V(){return Y},get net(){return Se},get room(){return As},resume:Fh,cget:Ka,keepG:Sr,begin:yi,leave:kh,step:Lh,tap:rd,send:cn,UK:bt,BK:kt,MISS:Yn,result:xd,frame:Ph,menu:Mi,PRG:ws,online:xo,conn:lo},document.title="\u0E28\u0E36\u0E01\u0E01\u0E23\u0E38\u0E07\u0E40\u0E01\u0E48\u0E32"},50);
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
