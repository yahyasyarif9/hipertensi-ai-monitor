# 🏥 Hipertensi AI Monitor

> **Aplikasi web pintar untuk memantau tekanan darah, mengelola obat, dan mendapatkan rekomendasi kesehatan personal dari AI.**

[![React](https://img.shields.io/badge/React-19.0.3-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.3.0-lightgrey.svg)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-6.0.1-2D3748.svg)](https://www.prisma.io/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

---

## 📋 Deskripsi

**Hipertensi AI Monitor** adalah aplikasi web berbasis AI yang membantu penderita hipertensi untuk:

- 📊 **Memantau tekanan darah** secara real-time dengan visualisasi grafik interaktif
- 💊 **Mengelola jadwal obat** dan tracking kepatuhan minum obat
- 🤖 **Mendapat rekomendasi personal** dari AI berdasarkan riwayat kesehatan
- ⚠️ **Deteksi dini** kondisi berbahaya dengan sistem alert otomatis
- 🔌 **Simulasi data IoT** untuk testing dan demo

Aplikasi ini dirancang dengan UI modern menggunakan **glassmorphism design**, fully responsive untuk **mobile, tablet, dan desktop**, serta dilengkapi **AI Assistant** berbasis Google Gemini untuk konsultasi kesehatan.

---

## ✨ Fitur Utama

### 1. 🏠 Dashboard Interaktif
- Statistik real-time (total pembacaan, kepatuhan obat, alert aktif)
- Grafik tren tekanan darah (sistolik & diastolik)
- Tabel pembacaan terbaru dengan kategori (Normal, Pra-Hipertensi, Hipertensi)
- Panel rekomendasi AI personal

### 2. 💊 Manajemen Obat
- Tambah/edit/hapus jadwal obat
- Log minum obat dengan status (Tepat Waktu, Terlambat, Terlewat)
- Perhitungan adherence rate otomatis
- Laporan efek samping

### 3. 🤖 AI Health Assistant
- Chat dengan AI untuk pertanyaan kesehatan
- Rekomendasi diet DASH, olahraga, dan gaya hidup
- Analisis tren berdasarkan data historis
- 3 tingkat kematangan data (7 hari, 14-28 hari, 30+ hari)

### 4. 🔌 IoT Simulator
- Generate data random realistis
- Skenario demo (Normal, Pra-Hipertensi, Hipertensi, Krisis)
- Time-travel seeder untuk data historis (7/14/30 hari)

### 5. ⚠️ Sistem Alert
- Alert otomatis untuk Krisis Hipertensi (Sistolik ≥180 atau Diastolik ≥120)
- Notifikasi untuk kondisi berbahaya
- Status tracking (Active, Acknowledged, Resolved)

### 6. 🎨 UI/UX Modern
- Glassmorphism design dengan Tailwind CSS
- Fully responsive (mobile-first approach)
- Animasi smooth dengan custom CSS animations
- Dark gradient backgrounds dengan blob animations
- Lucide React icons untuk visual consistency

---

## 🛠️ Tech Stack

### Frontend
- **React 19.0.3** - UI framework
- **Vite 5.4.8** - Build tool & dev server
- **Tailwind CSS 3.4.13** - Utility-first CSS framework
- **React Router DOM 6.26.2** - Client-side routing
- **Recharts 2.10.1** - Data visualization
- **Lucide React 0.344.0** - Icon library
- **Axios 1.7.1** - HTTP client

### Backend
- **Node.js 18+** - Runtime environment
- **Express 4.21.2** - Web framework
- **Prisma 6.0.1** - ORM (Object-Relational Mapping)
- **PostgreSQL** - Database (via Supabase)
- **Google Generative AI (Gemini)** - AI recommendation engine
- **JSON Web Tokens** - Authentication

### Database Schema
11 tabel: `User`, `BloodPressure`, `Medication`, `MedicationSchedule`, `MedicationLog`, `SideEffect`, `AdherenceSummary`, `IoTDevice`, `BodyCondition`, `Alert`, `Recommendation`

---

## 🚀 Quick Start

### Prasyarat
- Node.js 18+ dan npm 9+
- PostgreSQL atau akun Supabase
- Gemini API key dari [Google AI Studio](https://makersuite.google.com/app/apikey)

### Instalasi

1. **Clone repository**
```bash
git clone https://github.com/username/hipertensi-ai-monitor.git
cd hipertensi-ai-monitor
```

2. **Setup Backend**
```bash
cd server
npm install

# Buat file .env
echo "PORT=5000" >> .env
echo "DATABASE_URL=your-postgresql-connection-string" >> .env
echo "GEMINI_API_KEY=your-gemini-api-key" >> .env

# Setup database
npx prisma generate
npx prisma db push

# Jalankan server
npm run dev
```

3. **Setup Frontend**
```bash
cd ../client
npm install

# Jalankan dev server
npm run dev
```

4. **Akses aplikasi**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

---

## 📚 Dokumentasi

Dokumentasi lengkap tersedia dalam file-file berikut:

| File | Deskripsi |
|------|-----------|
| **[INSTALASI.md](INSTALASI.md)** | Panduan instalasi lengkap step-by-step |
| **[PANDUAN-PENGGUNA.md](PANDUAN-PENGGUNA.md)** | Manual pengguna untuk semua fitur |
| **[API-DOCUMENTATION.md](API-DOCUMENTATION.md)** | API reference lengkap dengan examples |
| **[DEPLOYMENT.md](DEPLOYMENT.md)** | Panduan deploy ke Railway & Vercel |
| **[TECHNICAL-REPORT.md](TECHNICAL-REPORT.md)** | Laporan teknis fitur & teknologi |

---

## 🎯 Use Cases

### Untuk Pasien Hipertensi:
- ✅ Tracking tekanan darah harian dengan mudah
- ✅ Reminder dan tracking minum obat
- ✅ Mendapat insight kesehatan dari AI
- ✅ Deteksi dini kondisi berbahaya

### Untuk Dokter/Klinisi:
- ✅ Monitor pasien jarak jauh
- ✅ Data historis lengkap untuk diagnosis
- ✅ Laporan adherence obat
- ✅ Export data untuk analisis

### Untuk Developer:
- ✅ Modern tech stack sebagai portfolio
- ✅ Clean code architecture
- ✅ Full REST API documentation
- ✅ Ready untuk customization

---

## 🏗️ Struktur Project

```
hipertensi-ai-monitor/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── pages/         # Halaman utama (Home, Dashboard, dll)
│   │   ├── components/    # Komponen reusable
│   │   ├── api/           # API client setup
│   │   ├── contexts/      # React contexts (Auth)
│   │   └── lib/           # Utility functions
│   └── public/            # Static assets
│
├── server/                # Backend Express
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── repositories/     # Data access layer
│   ├── src/
│   │   ├── modules/      # Feature modules (AI, etc)
│   │   └── config/       # Configuration files
│   └── prisma/           # Database schema
│
├── INSTALASI.md          # Setup guide
├── PANDUAN-PENGGUNA.md   # User manual
├── API-DOCUMENTATION.md  # API docs
└── DEPLOYMENT.md         # Deploy guide
```

---

## 👥 Tim Pengembang - Kelompok 9

| Nama | Role | Tanggung Jawab |
|------|------|----------------|
| **Haidar Dare Snowy** | Backend Core | Database, Authentication, Medication API |
| **Farida** | IoT & Rules | IoT Simulator, Rule Engine, Alert System |
| **Oryza** | AI Engineer | AI Integration, Recommendation Engine, Chatbot |
| **Akmar** | Frontend Lead | UI/UX, Dashboard, Responsive Design |

---

## 🔐 Security

- ✅ JWT-based authentication
- ✅ Password hashing dengan bcrypt
- ✅ Input validation & sanitization
- ✅ CORS protection
- ✅ Rate limiting pada API
- ✅ HTTPS only di production
- ✅ Environment variables untuk secrets

---

## 📊 Database Schema Highlights

```prisma
model User {
  id            Int       @id @default(autoincrement())
  email         String    @unique
  password      String
  name          String
  dateOfBirth   DateTime?
  gender        String?
  bloodPressures BloodPressure[]
  medications    Medication[]
}

model BloodPressure {
  id          Int       @id @default(autoincrement())
  userId      Int
  systolic    Int
  diastolic   Int
  heartRate   Int?
  category    String    // Normal, Pra-Hipertensi, dll
  timestamp   DateTime  @default(now())
  user        User      @relation(fields: [userId], references: [id])
}

model Medication {
  id          Int       @id @default(autoincrement())
  userId      Int
  name        String
  dosage      String
  frequency   String
  startDate   DateTime
  endDate     DateTime?
  isActive    Boolean   @default(true)
  user        User      @relation(fields: [userId], references: [id])
}
```

---

## 🧪 Testing

### Manual Testing
```bash
# Backend
cd server
npm test

# Frontend
cd client
npm run test
```

### API Testing dengan Postman
Import collection dari `API-DOCUMENTATION.md`

---

## 🚀 Deployment

### Production URLs:
- **Frontend**: https://hipertensi-ai-monitor.vercel.app
- **Backend API**: https://hipertensi-server.railway.app

### Deploy Stack:
- **Frontend**: Vercel (auto-deploy dari GitHub)
- **Backend**: Railway (auto-deploy dari GitHub)
- **Database**: Supabase (PostgreSQL managed)

Detail lengkap di **[DEPLOYMENT.md](DEPLOYMENT.md)**

---

## 📈 Roadmap

### Version 1.0 (Current) ✅
- Dashboard dengan grafik interaktif
- Manajemen obat & adherence tracking
- AI recommendation & chatbot
- IoT simulator
- Alert system

### Version 1.1 (Upcoming)
- [ ] Export data ke PDF/Excel
- [ ] Email notifications untuk alert
- [ ] Multi-language support (English, Indonesian)
- [ ] Dark mode toggle
- [ ] PWA support untuk offline access

### Version 2.0 (Future)
- [ ] Integration dengan real IoT devices (smartwatch, BP monitor)
- [ ] Video consultation dengan dokter
- [ ] Social features (support groups)
- [ ] Advanced analytics dengan ML predictions
- [ ] Mobile app (React Native)

---

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

Project ini menggunakan [MIT License](LICENSE).

---

## 📞 Contact & Support

- **Email**: kelompok9@gmail.com
- **GitHub**: [Repository Link]
- **Issues**: [GitHub Issues]

---

## 🙏 Acknowledgments

- **Google Gemini AI** untuk AI recommendation engine
- **Supabase** untuk managed PostgreSQL
- **Railway** & **Vercel** untuk hosting gratis
- **Tailwind CSS** untuk utility-first CSS framework
- **Recharts** untuk beautiful data visualization

---

## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Medications Management
![Medications](screenshots/medications.png)

### AI Assistant
![AI Assistant](screenshots/ai-assistant.png)

### Mobile Responsive
![Mobile](screenshots/mobile.png)

---

<div align="center">

**Made with ❤️ by Kelompok 9**

⭐ Star this repo if you find it useful! ⭐

</div>
