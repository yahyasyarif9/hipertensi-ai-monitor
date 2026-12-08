# 📦 Panduan Instalasi - Hipertensi AI Monitor

## Prasyarat

Pastikan sistem Anda sudah terinstal:
- **Node.js** versi 18.x atau lebih tinggi
- **npm** versi 9.x atau lebih tinggi
- **Git** untuk version control
- **PostgreSQL** database (atau gunakan Supabase)

---

## 🚀 Langkah-langkah Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/username/hipertensi-ai-monitor.git
cd hipertensi-ai-monitor
```

### 2. Setup Backend (Server)

#### a. Masuk ke folder server
```bash
cd server
```

#### b. Install dependencies
```bash
npm install
```

#### c. Konfigurasi Environment Variables
Buat file `.env` di folder `server/` dengan isi:

```env
PORT=5000
DATABASE_URL="postgresql://username:password@host:port/database"
GEMINI_API_KEY="your-gemini-api-key-here"
```

**Cara mendapatkan Gemini API Key:**
1. Kunjungi: https://makersuite.google.com/app/apikey
2. Login dengan akun Google
3. Buat API Key baru
4. Copy dan paste ke `.env`

#### d. Setup Database dengan Prisma
```bash
# Generate Prisma Client
npx prisma generate

# Jalankan migrasi database
npx prisma migrate dev --name init

# (Opsional) Seed data dummy
npx prisma db seed
```

#### e. Jalankan Server
```bash
npm run dev
```

Server akan berjalan di `http://localhost:5000`

---

### 3. Setup Frontend (Client)

#### a. Buka terminal baru, masuk ke folder client
```bash
cd client
```

#### b. Install dependencies
```bash
npm install
```

#### c. Konfigurasi API Endpoint (Opsional)
Jika server berjalan di port berbeda, edit file `client/src/api/client.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

#### d. Jalankan Development Server
```bash
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

---

## 🔧 Troubleshooting

### Error: "Cannot connect to database"
- Pastikan DATABASE_URL di `.env` sudah benar
- Cek apakah PostgreSQL/Supabase sudah berjalan
- Test koneksi database: `npx prisma db pull`

### Error: "Gemini API Key invalid"
- Verifikasi API key di Google AI Studio
- Pastikan tidak ada spasi di awal/akhir key
- Cek quota API di dashboard Google AI

### Error: "Port already in use"
- Ubah PORT di `.env` server
- Atau matikan aplikasi yang menggunakan port tersebut:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  ```

### Error: "Module not found"
- Hapus `node_modules` dan `package-lock.json`
- Install ulang: `npm install`

---

## 📱 Build untuk Production

### Backend
```bash
cd server
# Backend Express tidak perlu build, siap deploy langsung
```

### Frontend
```bash
cd client
npm run build
```

File hasil build ada di folder `client/dist/`

---

## 🌐 Deploy ke Hosting

### Backend (Server)
Rekomendasi platform:
- **Railway**: https://railway.app
- **Render**: https://render.com
- **Heroku**: https://heroku.com

Langkah deploy ke Railway:
1. Push code ke GitHub
2. Connect repository di Railway
3. Set environment variables (PORT, DATABASE_URL, GEMINI_API_KEY)
4. Deploy otomatis

### Frontend (Client)
Rekomendasi platform:
- **Vercel**: https://vercel.com (paling mudah)
- **Netlify**: https://netlify.com
- **GitHub Pages**

Langkah deploy ke Vercel:
1. `npm run build` di folder client
2. Install Vercel CLI: `npm i -g vercel`
3. `vercel --prod`

---

## 🧪 Testing Instalasi

Setelah semua berjalan, test fitur berikut:

1. ✅ Buka `http://localhost:5173`
2. ✅ Register akun baru
3. ✅ Login dengan akun yang dibuat
4. ✅ Lihat Dashboard (harus muncul grafik)
5. ✅ Tambah obat di halaman Kelola Obat
6. ✅ Simulasi data IoT di IoT Simulator
7. ✅ Chat dengan AI Assistant

---

## 📞 Kontak Support

Jika mengalami masalah instalasi:
- Email: kelompok9@gmail.com
- GitHub Issues: [Link ke repo]

---

**Selamat! Aplikasi Hipertensi AI Monitor sudah siap digunakan! 🎉**
