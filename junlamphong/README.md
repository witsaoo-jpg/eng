# จูนลำโพง

เว็บแอปวัดเสียงลำโพงด้วยไมค์ แล้วคำนวณค่า EQ ให้ตั้งกับแอมป์ตัวไหนก็ได้ ไม่มีเซิร์ฟเวอร์ ไม่ต้อง build เสียงและผลวัดอยู่ในเครื่องผู้ใช้เท่านั้น

เปิดผ่าน https เท่านั้นไมค์จึงจะทำงาน ทดลองในเครื่อง: `python3 -m http.server 8080` แล้วเปิด `http://localhost:8080`

## ไฟล์

- `core.js`: ตัวคำนวณทั้งหมด (วิเคราะห์เสียง เส้นเป้าหมาย เกณฑ์ EBU คำนวณ EQ สร้างเสียงทดสอบ) ไม่แตะหน้าจอ
- `ui.js`: หน้าจอ ไมค์ กราฟ วงแหวนสเปกตรัม โหมดมืดและสว่าง
- `selftest.js`: ตรวจระบบ 20 ข้อ รันด้วย `node selftest.js` หรือปุ่ม "ตรวจระบบ" ในหน้าเว็บ
- `index.html`, `manifest.webmanifest`, `sw.js`: โครงหน้า ติดตั้งเป็นแอป และใช้แบบไม่ต่อเน็ต

เมื่อแก้ไฟล์ ให้เปลี่ยนเลขใน `sw.js` (ตัวแปร `C`)

## แอปไม่ได้สั่งแอมป์โดยตรง

แอปบอกค่าให้ผู้ใช้ไปตั้งเอง 5 แบบ: ปุ่มซับ/ทุ้ม/แหลม, ปุ่มทุ้ม/แหลม, EQ 5 ถึง 31 แบนด์หรือกำหนดความถี่เอง, ฟิลเตอร์สำหรับบอร์ด DSP และข้อความ GraphicEQ สำหรับ Wavelet หรือ Equalizer APO

## ที่มาของหลักการ

| แหล่ง | สิ่งที่ใช้ในแอป |
| --- | --- |
| [ITU-R BS.1116-3](https://www.itu.int/dms_pubrec/itu-r/rec/bs/R-REC-BS.1116-3-201502-I!!PDF-E.pdf) | pink noise 1/3 ออกเทฟ 50 Hz ถึง 16 kHz ซ้ายกับขวาต่างกันไม่เกิน 2 dB |
| [EBU Tech 3276 (สรุปใน EBU Technical Review 274)](https://tech.ebu.ch/files/live/sites/tech/files/shared/techreview/trev_274-hoeg.pdf) | กรอบ ±3 dB เทียบค่าเฉลี่ย 200 Hz ถึง 4 kHz ขอบล่างลาด 1 dB/ออกเทฟเหนือ 2 kHz (อ่านจากรูปในเอกสาร) |
| [Toole 2015](https://linkwitzlab.com/Toole-Room%20calibration.pdf) | EQ ห้องได้ผลใต้ราว 300 Hz และไม่แก้หลุมจากเสียงหักล้าง |
| [Olive, Welti, McMullin 2013](https://aes2.org/publications/elibrary-page/?id=17042) | คนชอบเบสมากกว่าเสียงเรียบ และรสนิยมต่างกันมาก |
| [Archimago 2026](https://archimago.blogspot.com/2026/07/room-target-curves-then-now-and-options.html) | ตัวเลขเส้น B&K 1974 และ Harman 2013 (ค่าประมาณที่อ่านจากงานต้นฉบับ) |
| [Room EQ Wizard](https://www.roomeqwizard.com/help/help/html/eqwindow.html) | ไม่ใส่ EQ เลยจุดที่ลำโพงตกเอง จำกัดแรงเร่งรวมและ Q |
| [Moving mic](https://www.htguide.com/forum/articles/do-it-yourself-diy/933194-how-to-measure-with-rew-for-room-eq) | ขยับไมค์เป็นวงราว 45 ซม. เฉลี่ยอย่างน้อย 30 เฟรม |
| [Acoustics Today 2017](https://acousticstoday.org/issues/2017AT/2017Summer/files/basic-html/page14.html) | ข้อจำกัดของไมค์ iPhone รุ่นเก่าในย่านต่ำ |

## ข้อจำกัด

- ตรวจกับลำโพงจำลองแล้ว ยังไม่ได้เทียบกับไมค์วัดเสียงและลำโพงจริง
- ไมค์มือถือแต่ละรุ่นไม่เท่ากัน ใช้เทียบก่อนกับหลังได้ดีกว่าอ่านค่าจริง ใส่ไฟล์คาลิเบรตของไมค์วัดเสียงได้
- จำนวนย่านที่ผ่าน EBU เป็นไม้บรรทัดเทียบ ไม่ใช่การรับรองตามมาตรฐาน

ฟอนต์ Kanit และ Anuphan ใช้สัญญาอนุญาต SIL OFL 1.1 (ดู `FONT-LICENSE.txt`)
