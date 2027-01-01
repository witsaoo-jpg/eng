// Network first so that updates arrive at once; the saved copy is used when offline.
// Change the number in C after editing files. The AI models are large and rarely change, so they are kept apart, saved on first use.
const C='niab-v14',M='niab-ai-1',F=['./','core.js','ai.js','tune.js','tone.js','ui.js','lib.js','shape.js','local.js','manifest.webmanifest','icons/192.png','icons/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('niab-')&&x!==C&&x!==M).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),own=u.origin===location.origin;if(!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 if(own&&e.request.url.startsWith(self.registration.scope+'ai/')){e.respondWith(caches.open(M).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.status===200)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r}));return}
 // ask the server every time: its pages may otherwise be reused for ten minutes after an update
 e.respondWith((own?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request)).then(r=>{if((r.ok&&!r.redirected)||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>{const c=await caches.open(C);return(await c.match(e.request))||(e.request.mode==='navigate'&&await c.match('./'))||Response.error()}))});
