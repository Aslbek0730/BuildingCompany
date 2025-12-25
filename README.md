# BuildingCompany - Qurilish Kompaniyasi Veb-sayti

Bu loyiha qurilish kompaniyasi uchun to'liq funksional veb-platforma bo'lib, React va Node.js texnologiyalari asosida qurilgan.

## 📋 Loyiha Haqida

BuildingCompany - bu qurilish kompaniyalari uchun mo'ljallangan full-stack veb-ilova. Loyiha ikki qismdan iborat:
- **Client** (Frontend): React asosida qurilgan foydalanuvchi interfeysi va admin panel
- **Server** (Backend): Node.js va Express asosida qurilgan REST API

## 🚀 Asosiy Xususiyatlar

### Umumiy Foydalanuvchilar Uchun:
- 🏠 **Bosh sahifa** - Kompaniya haqida asosiy ma'lumotlar
- 🛠️ **Xizmatlar** - Kompaniya ko'rsatadigan xizmatlar ro'yxati
- 📁 **Portfolio** - Bajarilgan loyihalar galereyasi
- 🧮 **Kalkulyator** - Narx hisoblash kalkulyatori
- ℹ️ **Biz Haqimizda** - Kompaniya tarixi va maqsadlari
- 📰 **Blog** - Yangiliklar va maqolalar
- 📞 **Aloqa** - Mijozlar bilan bog'lanish formasi

### Admin Panel:
- 🔐 **Autentifikatsiya** - JWT token asosida tizimga kirish
- 📊 **Dashboard** - Statistika va boshqaruv paneli
- 🛠️ **Xizmatlarni Boshqarish** - Xizmatlarni qo'shish, tahrirlash, o'chirish
- 📁 **Loyihalarni Boshqarish** - Portfolio loyihalarini boshqarish
- 📰 **Blog Boshqaruvi** - Maqolalarni boshqarish
- 📋 **So'rovlarni Boshqarish** - Mijoz so'rovlarini ko'rish va boshqarish
- 👥 **Adminlar Boshqaruvi** - Admin foydalanuvchilarni boshqarish

## 🛠️ Texnologiyalar

### Frontend:
- **React 18** - UI kutubxonasi
- **React Router DOM** - Routing
- **Vite** - Build tool va dev server
- **Axios** - HTTP so'rovlar
- **Framer Motion** - Animatsiyalar
- **React Helmet Async** - SEO optimizatsiya

### Backend:
- **Node.js** - Server muhiti
- **Express** - Web framework
- **MongoDB** - Ma'lumotlar bazasi
- **Mongoose** - MongoDB ODM
- **JWT** - Autentifikatsiya
- **Multer** - Fayl yuklash
- **Nodemailer** - Email xabarlar
- **Zod** - Ma'lumotlar validatsiyasi
- **Bcrypt** - Parol hashlash
- **Helmet** - Xavfsizlik
- **CORS** - Cross-origin so'rovlar
- **Express Rate Limit** - So'rovlar cheklovi

## 📦 O'rnatish

### Talablar:
- Node.js (v16 yoki yuqori)
- MongoDB (local yoki cloud)
- npm yoki yarn

### 1. Loyihani Klonlash

```bash
git clone <repository-url>
cd BuildingCompany
```

### 2. Server O'rnatish

```bash
# Server papkasiga o'ting
cd server

# Dependencies o'rnatish
npm install

# Environment fayl yaratish
# .env fayl yarating va quyidagi o'zgaruvchilarni to'ldiring:
```

`.env` faylida quyidagi o'zgaruvchilarni belgilang:

```env
NODE_ENV=development
PORT=4000
MONGO_URI=mongodb://localhost:27017/Building
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FROM_EMAIL=no-reply@example.com
UPLOAD_DIR=uploads
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
```

**Muhim eslatmalar:**
- `MONGO_URI` - MongoDB ulanish manzili (local yoki cloud)
- `JWT_SECRET` - Xavfsizlik uchun kuchli parol (production uchun)
- `CLIENT_URL` - Frontend manzili (development: http://localhost:5173)
- `SMTP_*` - Email yuborish uchun (Gmail yoki boshqa SMTP server)

### 3. Admin Foydalanuvchi Yaratish

```bash
cd server
npm run seed:admin admin@example.com StrongPassword123
```

Bu buyruq birinchi admin foydalanuvchini yaratadi. Email va parolni o'zingizga mos qilib o'zgartiring.

### 4. Client O'rnatish

```bash
# Root papkaga qayting
cd ..

# Client papkasiga o'ting
cd client

# Dependencies o'rnatish
npm install

# Environment fayl yaratish (agar kerak bo'lsa)
# .env fayl yarating va quyidagi o'zgaruvchilarni to'ldiring:
```

`.env` faylida quyidagi o'zgaruvchilarni belgilang:

```env
VITE_API_URL=http://localhost:4000/api
```

## ▶️ Ishga Tushirish

### Development Rejimida

**1. MongoDB ni ishga tushiring:**
```bash
# Agar MongoDB local o'rnatilgan bo'lsa
mongod
```

Yoki MongoDB Atlas yoki boshqa cloud xizmatidan foydalansangiz, `MONGO_URI` ni moslashtiring.

**2. Server ni ishga tushiring:**

Terminal 1:
```bash
cd server
npm run dev
```

Server `http://localhost:4000` da ishga tushadi.

**3. Client ni ishga tushiring:**

Terminal 2:
```bash
cd client
npm run dev
```

Client `http://localhost:5173` da ishga tushadi.

### Production Rejimida

**1. Server ni build qiling va ishga tushiring:**

```bash
cd server
npm start
```

**2. Client ni build qiling:**

```bash
cd client
npm run build
```

Build qilingan fayllar `client/dist` papkasida yaratiladi. Bu fayllarni istalgan static hosting xizmatiga (Vercel, Netlify, va hokazo) yuklashingiz mumkin.

## 📁 Loyiha Strukturasi

```
BuildingCompany/
├── client/                 # Frontend qismi
│   ├── src/
│   │   ├── api/           # API so'rovlar
│   │   ├── components/    # React komponentlar
│   │   │   ├── layout/    # Layout komponentlar
│   │   │   └── ui/        # UI komponentlar
│   │   ├── context/       # React Context (Auth, Language)
│   │   ├── hooks/         # Custom hooks
│   │   ├── i18n/          # Tarjimalar
│   │   ├── pages/         # Sahifalar
│   │   │   └── admin/     # Admin sahifalar
│   │   ├── routes/        # Route guardlar
│   │   ├── styles/        # CSS fayllar
│   │   └── utils/         # Utility funksiyalar
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Backend qismi
│   ├── src/
│   │   ├── config/        # Konfiguratsiya fayllar
│   │   ├── controllers/   # Controller funksiyalar
│   │   ├── middleware/    # Middleware funksiyalar
│   │   ├── models/        # MongoDB modellar
│   │   ├── routes/        # API route'lar
│   │   ├── scripts/       # Utility skriptlar
│   │   ├── services/      # Business logic
│   │   ├── utils/         # Utility funksiyalar
│   │   ├── app.js         # Express app
│   │   └── server.js      # Server entry point
│   ├── uploads/           # Yuklangan fayllar
│   └── package.json
│
└── README.md
```

## 🔑 API Endpoints

### Autentifikatsiya
- `POST /api/auth/login` - Admin tizimga kirish
- `POST /api/auth/logout` - Tizimdan chiqish
- `GET /api/auth/me` - Joriy foydalanuvchi ma'lumotlari

### Xizmatlar
- `GET /api/services` - Barcha xizmatlar ro'yxati
- `GET /api/services/:id` - Bitta xizmat ma'lumotlari
- `POST /api/services` - Yangi xizmat qo'shish (admin)
- `PUT /api/services/:id` - Xizmatni tahrirlash (admin)
- `DELETE /api/services/:id` - Xizmatni o'chirish (admin)

### Loyihalar
- `GET /api/projects` - Barcha loyihalar ro'yxati
- `GET /api/projects/:id` - Bitta loyiha ma'lumotlari
- `POST /api/projects` - Yangi loyiha qo'shish (admin)
- `PUT /api/projects/:id` - Loyihani tahrirlash (admin)
- `DELETE /api/projects/:id` - Loyihani o'chirish (admin)

### Blog
- `GET /api/blog` - Barcha maqolalar ro'yxati
- `GET /api/blog/:id` - Bitta maqola ma'lumotlari
- `POST /api/blog` - Yangi maqola qo'shish (admin)
- `PUT /api/blog/:id` - Maqolani tahrirlash (admin)
- `DELETE /api/blog/:id` - Maqolani o'chirish (admin)

### Aloqa va So'rovlar
- `POST /api/contact` - Aloqa formasi yuborish
- `GET /api/contact` - Barcha so'rovlar (admin)
- `POST /api/calculator` - Kalkulyator so'rovi yuborish
- `GET /api/calculator` - Barcha kalkulyator so'rovlari (admin)

### Fayl Yuklash
- `POST /api/upload` - Fayl yuklash (admin)

## 🔒 Xavfsizlik

- JWT token asosida autentifikatsiya
- Parollar bcrypt bilan hash qilinadi
- Helmet middleware xavfsizlik uchun
- CORS sozlamalari
- Rate limiting - so'rovlar cheklovi
- Input validatsiya (Zod)
- XSS va SQL injection himoyasi

## 🌐 Ko'p Tillilik

Loyiha ko'p tillilikni qo'llab-quvvatlaydi. Tarjimalar `client/src/i18n/translations.js` faylida saqlanadi.

## 📧 Email Xizmati

Loyiha email xabarlar yuborish imkoniyatiga ega. SMTP sozlamalarini `.env` faylida belgilang.

**Gmail uchun:**
1. Google Account sozlamalariga kiring
2. "2-Step Verification" ni yoqing
3. "App Passwords" dan yangi parol yarating
4. Bu parolni `SMTP_PASS` ga qo'ying

## 🐛 Muammolarni Hal Qilish

### MongoDB ulanmayapti
- MongoDB ishga tushganligini tekshiring
- `MONGO_URI` to'g'ri ekanligini tekshiring
- Firewall sozlamalarini tekshiring

### Port allaqachon band
- Boshqa portdan foydalaning (`.env` faylida `PORT` ni o'zgartiring)
- Yoki band portni to'xtating

### Admin yaratishda xatolik
- MongoDB ulanganligini tekshiring
- Email va parol to'g'ri formatda ekanligini tekshiring

### CORS xatosi
- `CLIENT_URL` va frontend manzili mos kelishini tekshiring

## 📝 Lisensiya

Bu loyiha shaxsiy loyiha sifatida yaratilgan.

## 👨‍💻 Yaratuvchi

Loyiha qurilish kompaniyalari uchun veb-platforma sifatida yaratilgan.

## 📞 Yordam

Agar savollar yoki muammolar bo'lsa, loyiha repository ga issue oching yoki aloqa formasi orqali bog'laning.

<h1>Bosh sahifa</h1>
<img src="./img/1.png" alt="">
<h1>2-sahifa</h1>
<img src="./img/2.png" alt="">
<h1>3-sahifa</h1>
<img src="./img/3.png" alt="">