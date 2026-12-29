// Service worker: เก็บไฟล์เกมไว้ในเครื่องเพื่อเล่นแบบไม่ต่อเน็ต
// เปลี่ยน VERSION ทุกครั้งที่แก้ไฟล์ เพื่อให้เครื่องผู้เล่นโหลดชุดใหม่
const PREFIX='krungkao-',VERSION='59c581e037',CACHE=PREFIX+VERSION;
const FILES=['./','manifest.webmanifest','three.min.js','matter.min.js','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png','chonburi-thai-400-normal.woff2','chonburi-latin-400-normal.woff2','sarabun-thai-500-normal.woff2','sarabun-latin-500-normal.woff2','sarabun-thai-700-normal.woff2','sarabun-latin-700-normal.woff2','sarabun-thai-800-normal.woff2','sarabun-latin-800-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
// ลบเฉพาะแคชเก่าของเกมนี้ ไม่แตะแคชของเว็บอื่นที่อยู่โดเมนเดียวกัน
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith(PREFIX)&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  if(e.request.mode==='navigate'){ // หน้าเกม: เอาของใหม่ก่อน ถ้าไม่มีเน็ตใช้ที่เก็บไว้
    e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.open(CACHE).then(c=>c.match('./'))));return}
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
