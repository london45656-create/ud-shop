# UD Shop — เว็บร้านค้า

เว็บ React + Vite ที่ย้ายจากส่วน `web/` ของ [23shop](https://github.com/chanispinitsuriya2312-netizen/23shop) มาเตรียมใช้งานกับ Firebase project `ud-shop-92a2f` โค้ด Android ไม่ได้รวมมาด้วย

## ตั้งค่า Firebase ใหม่

1. ใน Firebase Console ของ `ud-shop-92a2f` กด **Add app → Web** และลงทะเบียนแอป
2. ค่า Firebase Web SDK ของ `ud-shop-92a2f` อยู่ใน `.env.production` แล้ว หากต้องการเปลี่ยนค่าเฉพาะเครื่อง ให้คัดลอก `.env.example` เป็น `.env.local` แล้วแก้ค่า ไฟล์ `.env.local` ไม่ถูก commit
3. เปิดบริการ Authentication และ Cloud Firestore ตามที่เว็บใช้งาน สร้างบัญชีผู้ดูแลและตรวจสอบสิทธิ์ให้เหมาะสม
4. ติดตั้งแพ็กเกจด้วย `npm ci` และ build ด้วย `npm run build` จากนั้นตรวจสอบก่อน deploy Firebase Hosting

ไฟล์ `.firebaserc` ชี้ไปที่ `ud-shop-92a2f` แล้ว การตั้งค่า URL สำหรับ SEO ใช้ `https://ud-shop-92a2f.web.app` โปรดตรวจสอบว่าเป็น URL Hosting จริง และแก้ใน `index.html`, `src/lib/seo.js`, `public/robots.txt`, `public/sitemap.xml` หากใช้โดเมนอื่น

## ทดสอบในเครื่องด้วย Emulator

ติดตั้ง Firebase CLI และ Java แล้วใช้ `npm ci` จากนั้นเปิดเทอร์มินัลแยกรัน `npm run emu`, `npm run seed` และ `npm run dev` ตามลำดับ การตั้งค่า development ใช้ emulator โดยปริยาย บัญชี `admin@shophub.com` / `123456` ใน seed ใช้สำหรับ emulator เท่านั้น

## ข้อควรตรวจสอบก่อนเปิดใช้จริง

- การย้ายโค้ดไม่ได้ย้ายข้อมูล Firestore, ผู้ใช้ Authentication, ไฟล์ Storage หรือการตั้งค่า Firebase จากโปรเจกต์เดิม ต้องวางแผนย้ายและตรวจสอบแยกต่างหาก
- `firestore.rules` เป็นกฎเดิมจากต้นทาง และอนุญาตผู้ใช้ที่ล็อกอินทุกคนทำงานบางอย่างที่ควรเป็นของแอดมิน รวมถึงอ่านคำสั่งซื้อ **อย่า deploy กฎเหล่านี้ขึ้น production ก่อนแก้และทดสอบการกำหนดสิทธิ์**
- ห้ามใช้ `npm run seed:live` กับ production โดยไม่ตรวจสอบสคริปต์และกำหนดบัญชีที่ปลอดภัย สคริปต์มีข้อมูลตัวอย่างและค่ารหัสผ่านเริ่มต้น
- ตรวจสอบ URL, Authentication providers, Firestore indexes และการตั้งค่าอื่น ๆ ก่อนเผยแพร่ เว็บที่ build จะอ่านค่า Firebase ณ เวลา build
