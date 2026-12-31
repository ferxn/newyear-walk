# สุขสันต์วันปีใหม่ 2570

แต่งตัวละคร pixel art เขียนชื่อกับคำอธิษฐาน กดส่ง แล้วตัวละครจะลงมาเดินริมแม่น้ำ

## เปิดบน GitHub Pages
Settings → Pages → Deploy from a branch → เลือก `main` และ `/ (root)` → Save

## ให้ทุกคนเห็นตัวละครของกันและกัน
GitHub Pages เก็บข้อมูลไม่ได้ จึงต้องใช้ Firebase Realtime Database

1. สร้างโปรเจกต์ที่ https://console.firebase.google.com แล้วสร้าง Realtime Database
2. ในแท็บ Rules วางเนื้อหาจาก `database.rules.json` แล้วกด Publish
3. คัดลอก URL ของฐานข้อมูลไปใส่ใน `config.js`

ชื่อและคำอธิษฐานทุกคนเปิดอ่านได้ และไม่มีตัวกรองคำหยาบ ลบข้อความได้จากหน้า Data ใน Firebase (ใต้ `wishes`)
