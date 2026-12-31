# ตัวอ่านรูปอาหารของ "กินข้าวยัง" (Mac mini)

ให้ Mac mini ดูรูปแล้วบอกชื่อเมนู ไม่ใช้คีย์และไม่เสียค่า API ตัวเลขโภชนาการยังมาจาก `kinkhao-foods.js`

## 1. ติดตั้ง

ลง [Ollama](https://ollama.com/download) รุ่นใหม่และเปิดแอปหนึ่งครั้ง ต้องมี Node.js รุ่น 20 ขึ้นไป แล้ววางคำสั่งนี้ใน Terminal

    mkdir -p ~/kinkhao-setup && cd ~/kinkhao-setup && B=https://witsaoo-jpg.github.io/eng && curl -fsSLO $B/kinkhao-src/server/install.sh && curl -fsSLO $B/kinkhao-src/server/kinkhao-server.mjs && curl -fsSLO $B/kinkhao-foods.js && bash install.sh

ตัวติดตั้งจะถามก่อนโหลดโมเดล (ราว 3.3 GB) และก่อนแก้ Cloudflare Tunnel จะตอบ n ที่ข้อหลังเพื่อลองในเครื่องก่อนก็ได้

## 2. ลองในเครื่องก่อน

    bash install.sh try ~/Desktop/food.jpg

จะได้ชื่อเมนูกับเวลาที่ใช้ ลองสัก 10 จานที่กินบ่อย ถ้าตอบผิดมาก ลองโมเดลใหญ่ขึ้นด้วย `MODEL=qwen3-vl:8b-instruct bash install.sh` (ราว 6.2 GB และใช้แรมมากขึ้น)

## 3. ใช้จากมือถือ

รัน `bash install.sh` อีกครั้งแล้วตอบ y เพื่อเปิดชื่อ `kinkhao.oyadata.com` หรือเพิ่มเองใน Cloudflare Tunnel ให้ชี้ไป `http://localhost:8795` ชื่อนี้ต้องไม่มีหน้าล็อกอินของ Access เพราะแอปใช้รหัสของตัวเอง

จากนั้นเปิดแอป กด "ตั้งค่า AI" เลือก "Mac mini" แล้วใส่รหัสที่ได้ตอนติดตั้ง (ดูอีกครั้งด้วย `bash install.sh code`)

## เรื่องที่ควรรู้

- โมเดลใช้แรมหลาย GB ระหว่างอ่านรูป และคืนแรมเมื่อไม่มีรูปใหม่ 2 นาที รูปแรกจึงช้ากว่ารูปถัดไป
- อ่านทีละรูป ถ้าเครื่องอืดหรือกระทบงานอื่น ให้ถอนด้วย `bash install.sh remove`
- รูปผ่าน Cloudflare มาที่ Mac mini ไม่ถูกเก็บลงดิสก์และไม่อยู่ใน log แต่ยังห้ามถ่ายติดข้อมูลผู้ป่วย
- รับเฉพาะเว็บ https://witsaoo-jpg.github.io ถ้าย้ายโดเมน เพิ่ม `"origins":["https://โดเมนใหม่"]` ใน `~/kinkhao-server/config.json` แล้วรัน `install.sh` ซ้ำ
- เมื่อแก้ `kinkhao-foods.js` ให้รัน `install.sh` ซ้ำ เพื่อให้ AI รู้จักเมนูใหม่
- ดูบันทึก: `tail -f ~/kinkhao-server/server.log`
