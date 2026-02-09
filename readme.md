Workshop 5.1 – 5.2

โปรเจกต์นี้เป็นการสร้าง REST API ด้วย Node.js + Express สำหรับจัดการข้อมูลนักศึกษา

✅ Workshop 5.1

สร้าง API ตามนี้

GET /students — ดูนักศึกษาทั้งหมด

GET /students/:id — ดูนักศึกษาคนเดียว

POST /students — เพิ่มนักศึกษา

PUT /students/:id — แก้ไขข้อมูล

DELETE /students/:id — ลบข้อมูล

มีข้อมูลเริ่มต้น 3 คน

✅ Workshop 5.2

ทำ Middleware ตรวจสอบข้อมูลก่อนเพิ่มนักศึกษา

ต้องมี name และ age

ถ้าไม่ครบ ส่ง error 400 “Invalid data”

ทดสอบผ่านทางpostmanแก้ไขลองทำ