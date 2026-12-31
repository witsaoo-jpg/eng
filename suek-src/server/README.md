# เซิร์ฟเวอร์ศึกกรุงเก่า (Mac mini)

ใช้เฉพาะโหมด "เล่นกับเพื่อน" ภารกิจและสู้กับคอมเล่นได้โดยไม่ต้องมีเซิร์ฟเวอร์

## 1. ติดตั้ง

เปิด Terminal บน Mac mini แล้ววางคำสั่งนี้ทั้งบรรทัด

    mkdir -p ~/suek-setup && cd ~/suek-setup && curl -fsSLO https://witsaoo-jpg.github.io/eng/suek-src/server/install.sh && curl -fsSLO https://witsaoo-jpg.github.io/eng/suek-src/server/suek-server.mjs && bash install.sh

หรือถ้ามีไฟล์ zip ให้แตกแล้วรัน `bash ~/Downloads/suek-server/install.sh`

ต้องมี Node.js รุ่น 20 ขึ้นไป โปรแกรมจะเปิดเองเมื่อเครื่องเปิดและเข้าสู่ระบบ และเปิดใหม่เองถ้าล้ม

## 2. เปิดชื่อ suek.oyadata.com

ถ้า tunnel ตั้งค่าด้วยไฟล์ในเครื่อง ตัวติดตั้งจะหาเจอและถามก่อนแก้ให้ ตอบ y ได้เลย (สำรองไฟล์เดิมไว้ และคืนให้เองถ้าตรวจแล้วไม่ผ่าน) ถ้าไม่เจอ ให้ทำเองตามนี้

เลือกตามแบบที่ใช้กับ Cloudflare Tunnel อยู่

**ตั้งค่าในหน้าเว็บ Cloudflare:** เข้า tunnel เดิม เพิ่ม public hostname ใหม่ subdomain `suek` domain `oyadata.com` service `HTTP` `localhost:8790`

**ตั้งค่าในไฟล์ `~/.cloudflared/config.yml`:** เพิ่ม 2 บรรทัดนี้ใน `ingress` ก่อนบรรทัดสุดท้ายที่เป็น `http_status:404`

      - hostname: suek.oyadata.com
        service: http://localhost:8790

แล้วรัน `cloudflared tunnel route dns ชื่อtunnel suek.oyadata.com` และเปิด cloudflared ใหม่

ชื่อนี้ต้องไม่มีหน้าล็อกอินของ Cloudflare Access ไม่อย่างนั้นเพื่อนจะเข้าเกมไม่ได้ ชื่ออื่นที่ตั้ง Access ไว้ให้คงเดิม

## 3. ทดสอบ

    curl https://suek.oyadata.com/health

ถ้าได้ `{"ok":true,...}` เปิดเกม เลือก เล่นกับเพื่อน แล้วตั้งห้องได้เลย

## ความปลอดภัย

- รับการเชื่อมต่อจากในเครื่องเท่านั้น (127.0.0.1) ไม่ต้องเปิดพอร์ตที่เราเตอร์
- รับเฉพาะเกมที่เปิดจาก https://witsaoo-jpg.github.io
- ถ้า Node รองรับ (รุ่น 22.13 ขึ้นไป) โปรแกรมจะอ่านได้เฉพาะโฟลเดอร์ของตัวเอง แยกจาก AION, SymptomCare และงานอื่น
- ใช้แรมไม่เกินราว 256 MB จำกัด 20 ห้อง 100 การเชื่อมต่อ
- ไม่มีบัญชีผู้เล่น ไม่มีช่องพิมพ์ข้อความ ผู้เล่นเลือกฉายาและประโยคที่เตรียมไว้เท่านั้น ไม่เก็บชื่อหรือที่อยู่เครื่อง

## คำสั่งที่ใช้บ่อย

- ดูบันทึก: `tail -f ~/suek-server/server.log`
- อัปเดต: วางไฟล์ใหม่แล้วรัน `install.sh` ซ้ำ
- ถอนออก: `bash install.sh remove`

เกมและเซิร์ฟเวอร์ต้องเป็นรุ่นเดียวกัน เมื่ออัปเดตกติกาเกม ให้อัปเดตเซิร์ฟเวอร์ด้วย

ใช้ไลบรารี [ws](https://github.com/websockets/ws) (MIT License)
