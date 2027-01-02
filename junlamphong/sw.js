// เอาของใหม่จากเน็ตก่อน ถ้าไม่มีเน็ตใช้ที่เก็บไว้ เปลี่ยนเลขใน C เมื่อแก้ไฟล์
const C='junlamphong-v2',F=['./','core.js','dsp.js','qrcode.js','selftest.js','ui.js','studio.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','kanit-thai-700-normal.woff2','kanit-latin-700-normal.woff2','anuphan-thai-wght-normal.woff2','anuphan-latin-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('junlamphong-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(async()=>{const c=await caches.open(C);return(await c.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'&&await c.match('./'))||Response.error()}))});
