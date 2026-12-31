// เปิดแอปได้แม้ไม่มีเน็ต เปลี่ยน VERSION ทุกครั้งที่แก้ไฟล์ OCR เก็บแยกเพราะไฟล์ใหญ่และไม่ค่อยเปลี่ยน
const PRE='aionhealth-',VERSION='3',CACHE=PRE+VERSION,OCR=PRE+'ocr-1';
const FILES=['./','app.js','cockpit.js','live.js','chakra-petch-latin-600-normal.woff2','chakra-petch-latin-700-normal.woff2','chakra-petch-thai-600-normal.woff2','parse.js','analyze.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','anuphan-thai-wght-normal.woff2','anuphan-latin-wght-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PRE)&&n!==CACHE&&n!==OCR).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=e.request.url,S=self.registration.scope;if(e.request.method!=='GET'||!u.startsWith(S))return;
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.open(CACHE).then(c=>c.match('./'))));return}
  if(u.startsWith(S+'ocr/')){e.respondWith(caches.open(OCR).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.status===200)c.put(e.request,n.clone()).catch(()=>{});return n}))));return}
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
