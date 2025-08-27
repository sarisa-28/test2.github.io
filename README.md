# เว็บไซต์ตรวจสอบข้อมูลผู้สมัคร (Check Registration)

เว็บนี้ใช้สำหรับตรวจสอบข้อมูลการสมัคร โดยให้ผู้ใช้กรอกเลขบัตรประชาชน 13 หลัก
ถ้าเคยลงทะเบียนแล้วจะแสดงรายละเอียดที่ MongoDB เก็บไว้ ถ้าไม่พบจะแสดงข้อความว่า "ไม่พบข้อมูลการลงทะเบียน"

## โครงสร้าง
```
check-registration/
├─ models/
│  └─ Registration.js
├─ public/
│  ├─ index.html
│  ├─ result.html
│  ├─ main.js
│  └─ style.css
├─ server.js
├─ package.json
└─ .env.example
```

## วิธีใช้งาน
1. ติดตั้ง Node.js เวอร์ชัน 18+
2. แตกไฟล์ ZIP เข้าโฟลเดอร์นี้
3. รันติดตั้งแพ็กเกจ
   ```bash
   npm install
   copy .env.example .env   # Windows
   ```
4. แก้ไฟล์ `.env` ใส่ค่า MONGO_URI ของคุณ
5. รันเซิร์ฟเวอร์
   ```bash
   npm run dev
   # หรือ
   npm start
   ```
6. เปิดเบราว์เซอร์ไปที่ [http://localhost:4000](http://localhost:4000)

## หมายเหตุ
- ใช้ collection `registrations` เหมือนเว็บสมัคร
- ต้องรันคู่กับฐานข้อมูลเดียวกันที่บันทึกข้อมูลจากเว็บสมัครสอบ
