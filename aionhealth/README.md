# AION Health

ส่งรูปจากแอปนาฬิกา (HUAWEI Health ภาษาไทย) แล้วดูผลวิเคราะห์การวิ่ง การนอน และค่าสุขภาพ

- รูปอ่านในเครื่องผู้ใช้ด้วย Tesseract ไม่ส่งออกและไม่เก็บรูป
- ผลวิเคราะห์มาจากสูตรใน `analyze.js` ไม่ใช้ AI
- ข้อมูลอยู่ในเบราว์เซอร์ของเครื่อง และใน Mac mini ถ้าต่อไว้
- ไม่ใช่เครื่องมือแพทย์ **ห้ามใส่ข้อมูลสุขภาพ ไฟล์สำรอง หรือรหัสลงใน repo**

## ไฟล์

- `index.html` หน้าเว็บและสี, `app.js` หน้าจอและการเก็บข้อมูล
- `parse.js` แปลงข้อความจากรูปเป็นตัวเลข แก้ที่นี่ถ้าแอปนาฬิกาเปลี่ยนหน้าตา
- `analyze.js` สูตรและเกณฑ์ พร้อมที่มา
- `cockpit.js` หน้าแรกแบบห้องนักบิน ไฟสถานะ และเล่นซ้ำการวิ่ง
- `live.js` ชีพจรสดผ่านบลูทูธ (Chrome บน Android และนาฬิกาที่มี HR Data Broadcasts)
- `ocr/` ตัวอ่านรูป (Tesseract, Apache 2.0), ฟอนต์ Anuphan และ Chakra Petch (OFL)
- `server/` โปรแกรมบน Mac mini
- แก้ไฟล์ใดแล้วให้เปลี่ยน `VERSION` ใน `sw.js`

## แยกออกเป็นเว็บของตัวเอง

1. ในแอปเดิม: ตั้งค่า > เก็บไฟล์สำรอง (ข้อมูลไม่ย้ายตามเมื่อเปลี่ยนโดเมน)
2. คัดลอกทั้งโฟลเดอร์นี้ไปเป็น repo ใหม่ เปิดได้ทันที ไม่ต้องแก้ที่อยู่ไฟล์

       cp -R aionhealth ~/aionhealth && cd ~/aionhealth && git init

3. ถ้าต่อ Mac mini เพิ่มโดเมนใหม่ใน `~/aionhealth-server/config.json` เช่น `"origins":["https://โดเมนใหม่"]` แล้วรัน `install.sh` ซ้ำ
4. เปิดเว็บใหม่ > ตั้งค่า > นำเข้าไฟล์
5. ในกรุงเก่า ลบโฟลเดอร์นี้ การ์ด `g_aionhealth` กับชื่อ `aionhealth` ใน `index.html`, `thumb-aionhealth.webp` และชื่อไฟล์นี้ใน `sw.js`

## Mac mini (ไม่บังคับ)

ใช้สำรองข้อมูลและถาม AION เป็นคำพูด ต้องมี Node.js รุ่น 20 ขึ้นไปและเปิดแอป Ollama ไว้ ใช้โมเดลเดียวกับ "กินข้าวยัง"

    mkdir -p ~/aionhealth-setup && cd ~/aionhealth-setup && B=https://witsaoo-jpg.github.io/eng/aionhealth/server && curl -fsSLO $B/install.sh && curl -fsSLO $B/aionhealth-server.mjs && bash install.sh

- ตัวติดตั้งถามก่อนโหลดโมเดลและก่อนแก้ Cloudflare Tunnel แล้วแสดงรหัส นำไปใส่ใน ตั้งค่า > Mac mini
- `bash install.sh try` ลองถาม, `code` ดูรหัส, `remove` ถอน (ข้อมูลยังอยู่)
- ข้อมูลอยู่ที่ `~/aionhealth-server/data` สำรองรายวันย้อนหลัง 14 ชุด
- ชื่อ `aionhealth.oyadata.com` ต้องไม่มีหน้าล็อกอินของ Access เพราะแอปใช้รหัสของตัวเอง
