// Service worker: เก็บไฟล์เกมไว้ในเครื่องเพื่อเล่นแบบไม่ต่อเน็ต
// เปลี่ยน VERSION ทุกครั้งที่แก้ไฟล์ เพื่อให้เครื่องผู้เล่นโหลดชุดใหม่
const PREFIX='krungkao-',VERSION='d6d03ff346',CACHE=PREFIX+VERSION,HANDS=PREFIX+'hands-1'; // HANDS: ตัวจับมือไฟล์ใหญ่ เก็บแยก ไม่ต้องโหลดใหม่ทุกครั้งที่อัปเดตเกม
const FILES=['./','khapchon.html','khapchon.js','thumb-khapchon.webp','kanit-thai-700-normal.woff2','kanit-latin-700-normal.woff2','anuphan-thai-500-normal.woff2','anuphan-latin-500-normal.woff2','ruenphae.html','ruenphae.js','thumb-ruenphae.webp','ballpuan.html','ballpuan.js','thumb-ballpuan.webp','suek.html','suek.js','thumb-suek.webp','guitar.html','airharp.html','muebaan.html','thumb-muebaan.webp','kinkhao.html','kinkhao-foods.js','thumb-kinkhao.webp','thumb-niab.webp','thumb-junlamphong.webp','kinkhao-pinto.svg','mitr-thai-500-normal.woff2','mitr-latin-500-normal.woff2','thumb-guitar.webp','thumb-airharp.webp','manifest.webmanifest','three.min.js','matter.min.js','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','chonburi-thai-400-normal.woff2','chonburi-latin-400-normal.woff2','sarabun-thai-500-normal.woff2','sarabun-latin-500-normal.woff2','sarabun-thai-700-normal.woff2','sarabun-latin-700-normal.woff2','sarabun-thai-800-normal.woff2','sarabun-latin-800-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// ลบเฉพาะแคชเก่าของเกมนี้ ไม่แตะแคชของเว็บอื่นที่อยู่โดเมนเดียวกัน
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE&&n!==HANDS).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  if(e.request.mode==='navigate'){ // หน้าเกม: เอาของใหม่ก่อน ถ้าไม่มีเน็ตใช้ที่เก็บไว้
    e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||c.match('./')))));return}
  if(e.request.url.startsWith(self.registration.scope+'hands/')){e.respondWith(caches.open(HANDS).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.status===200)c.put(e.request,n.clone()).catch(()=>{});return n}))));return}
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
