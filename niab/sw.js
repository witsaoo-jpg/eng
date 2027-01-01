// Network first so that updates arrive at once; the saved copy is used when offline.
const C='niab-v2',F=['./','core.js','ui.js','manifest.webmanifest','icons/192.png','icons/512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('niab-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url),own=u.origin===location.origin;if(!own&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 e.respondWith(fetch(e.request).then(r=>{if((r.ok&&!r.redirected)||r.type==='opaque'){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>{const c=await caches.open(C);return(await c.match(e.request))||(e.request.mode==='navigate'&&await c.match('./'))||Response.error()}))});
