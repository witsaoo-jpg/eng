# ตัวอ่านรูปอาหารของ "กินข้าวยัง" (Mac mini)

Mac mini รับรูปจากแอปแล้วถาม AI ว่าเป็นเมนูอะไร ตัวเลขโภชนาการยังมาจาก `kinkhao-foods.js` เลือก AI ได้ 2 แบบ

| | NVIDIA API | โมเดลในเครื่อง (Ollama) |
|---|---|---|
| แรมของ Mac mini | แทบไม่ใช้ | หลาย GB ระหว่างอ่านรูป |
| ต้องมี | คีย์จาก build.nvidia.com | แอป Ollama และโมเดลราว 3.3 GB |
| รูปถูกส่งไป | NVIDIA | ไม่ออกจาก Mac mini |
| เงื่อนไข | แบบฟรีใช้ทดลองเท่านั้น ห้ามใช้กับงานจริงหรือข้อมูลส่วนบุคคล | ไม่จำกัด |

## 1. ติดตั้ง

ต้องมี Node.js รุ่น 20 ขึ้นไป วางคำสั่งนี้ใน Terminal แล้ววางคีย์เมื่อโปรแกรมถาม

    mkdir -p ~/kinkhao-setup && cd ~/kinkhao-setup && B=https://witsaoo-jpg.github.io/eng && curl -fsSLO $B/kinkhao-src/server/install.sh && curl -fsSLO $B/kinkhao-src/server/kinkhao-server.mjs && curl -fsSLO $B/kinkhao-foods.js && bash install.sh nvidia

ถ้าจะใช้โมเดลในเครื่อง ลง [Ollama](https://ollama.com/download) เปิดแอปหนึ่งครั้ง แล้วเปลี่ยนคำท้ายเป็น `bash install.sh local` สลับไปมาได้ รหัสเข้าใช้ยังเป็นรหัสเดิม

คีย์เก็บใน `~/kinkhao-server/config.json` ซึ่งอ่านได้เฉพาะบัญชีของเครื่องนั้น **ห้ามใส่คีย์ใน repo หรือส่งในแชต**

ตัวติดตั้งจะถามก่อนแก้ Cloudflare Tunnel จะตอบ n เพื่อลองในเครื่องก่อนก็ได้

## 2. ลองในเครื่องก่อน

    bash install.sh try ~/Desktop/food.jpg

จะได้ชื่อเมนูกับเวลาที่ใช้ ลองสัก 10 จานที่กินบ่อย ถ้าตอบผิดมาก เปลี่ยนรุ่นได้

- NVIDIA: `NVMODEL=google/gemma-4-31b-it bash install.sh` (ใช้ชื่อรุ่นที่ดูรูปได้จาก build.nvidia.com)
- ในเครื่อง: `MODEL=qwen3-vl:8b-instruct bash install.sh local` (ราว 6.2 GB และใช้แรมมากขึ้น)

## 3. ใช้จากมือถือ

รัน `bash install.sh` อีกครั้งแล้วตอบ y เพื่อเปิดชื่อ `kinkhao.oyadata.com` หรือเพิ่มเองใน Cloudflare Tunnel ให้ชี้ไป `http://localhost:8795` ชื่อนี้ต้องไม่มีหน้าล็อกอินของ Access เพราะแอปใช้รหัสของตัวเอง

จากนั้นเปิดแอป กด "ตั้งค่า AI" เลือก "Mac mini" แล้วใส่รหัสที่ได้ตอนติดตั้ง (ดูอีกครั้งด้วย `bash install.sh code`)

## เรื่องที่ควรรู้

- NVIDIA แบบฟรีจำกัดราว 40 ครั้งต่อนาที และนับรวมกับโปรแกรมอื่นที่ใช้บัญชีเดียวกัน
- โมเดลในเครื่องใช้แรมหลาย GB ระหว่างอ่านรูป และคืนแรมเมื่อไม่มีรูปใหม่ 2 นาที รูปแรกจึงช้ากว่ารูปถัดไป
- อ่านทีละรูป ถ้าเครื่องอืดหรือกระทบงานอื่น ให้ถอนด้วย `bash install.sh remove`
- รูปผ่าน Cloudflare มาที่ Mac mini ไม่ถูกเก็บลงดิสก์และไม่อยู่ใน log แต่แบบ NVIDIA จะส่งรูปต่อไปที่ NVIDIA จึงห้ามถ่ายติดข้อมูลผู้ป่วย
- รับเฉพาะเว็บ https://witsaoo-jpg.github.io ถ้าย้ายโดเมน เพิ่ม `"origins":["https://โดเมนใหม่"]` ใน `~/kinkhao-server/config.json` แล้วรัน `install.sh` ซ้ำ
- เมื่อแก้ `kinkhao-foods.js` ให้รัน `install.sh` ซ้ำ เพื่อให้ AI รู้จักเมนูใหม่
- ดูบันทึก: `tail -f ~/kinkhao-server/server.log`
