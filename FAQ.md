# ❓ FAQ - Frequently Asked Questions

## 📋 Daftar Isi

1. [Umum](#umum)
2. [Instalasi & Setup](#instalasi--setup)
3. [Penggunaan Aplikasi](#penggunaan-aplikasi)
4. [Teknis & Development](#teknis--development)
5. [Keamanan & Privasi](#keamanan--privasi)
6. [Troubleshooting](#troubleshooting)
7. [Medis & Kesehatan](#medis--kesehatan)

---

## 🌟 Umum

### Apa itu Hipertensi AI Monitor?

Hipertensi AI Monitor adalah aplikasi web yang membantu penderita hipertensi untuk:
- Memantau tekanan darah secara teratur
- Mengelola jadwal dan kepatuhan minum obat
- Mendapatkan rekomendasi kesehatan personal dari AI
- Mendeteksi kondisi berbahaya secara otomatis

### Siapa yang bisa menggunakan aplikasi ini?

- **Pasien hipertensi** untuk self-monitoring
- **Keluarga pasien** untuk membantu monitoring
- **Tenaga kesehatan** untuk remote patient monitoring
- **Peneliti** untuk collect data hipertensi
- **Developer** sebagai referensi project healthcare

### Apakah aplikasi ini gratis?

Ya! Aplikasi ini **100% gratis** dan open-source (MIT License). Anda bisa:
- ✅ Menggunakan untuk personal use
- ✅ Modify sesuai kebutuhan
- ✅ Deploy di server sendiri
- ✅ Gunakan untuk komersial (dengan attribution)

### Apakah aplikasi ini sudah tersertifikasi medis?

**Tidak.** Aplikasi ini adalah:
- ✅ **Alat bantu** monitoring kesehatan
- ✅ **Educational tool** untuk belajar manajemen hipertensi
- ❌ **BUKAN pengganti** konsultasi dokter
- ❌ **BUKAN alat diagnostik** medis resmi

**Selalu konsultasi dengan dokter untuk keputusan medis.**

### Bagaimana AI memberikan rekomendasi?

AI (Google Gemini) menganalisis:
1. **Riwayat tekanan darah** Anda
2. **Tingkat kepatuhan obat** (berapa sering tepat waktu)
3. **Pola tidur & stres** (jika ada data IoT)
4. **Efek samping** yang dilaporkan
5. **Durasi monitoring** (semakin lama, semakin akurat)

Lalu AI memberikan saran:
- Diet DASH yang sesuai
- Jenis & durasi olahraga
- Manajemen stres
- Kapan harus konsultasi dokter

---

## 🛠️ Instalasi & Setup

### Apa saja yang perlu disiapkan sebelum instalasi?

**Software:**
- Node.js 18+ ([Download](https://nodejs.org))
- npm 9+ (included with Node.js)
- Git ([Download](https://git-scm.com))

**Accounts:**
- PostgreSQL database (atau Supabase gratis)
- Google Gemini API key (gratis)

**Hardware Minimum:**
- RAM: 4GB
- Storage: 1GB free space
- Internet: Untuk API calls

### Bagaimana cara mendapatkan Gemini API Key?

1. Buka https://makersuite.google.com/app/apikey
2. Login dengan akun Google
3. Klik **"Create API Key"**
4. Copy API key
5. Paste di file `.env`:
   ```env
   GEMINI_API_KEY="AIzaSy..."
   ```

**Note:** API key gratis dengan limit 60 requests/minute.

### Error "npm install" gagal, kenapa?

**Penyebab umum:**

1. **Node.js versi lama**
   ```bash
   node --version  # Harus 18+
   ```
   Solusi: Update Node.js

2. **npm cache corrupt**
   ```bash
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Koneksi internet lambat**
   ```bash
   npm install --verbose  # Lihat progress
   ```

4. **Permissions error (Mac/Linux)**
   ```bash
   sudo npm install  # Last resort
   ```

### Database connection error, bagaimana fix?

**Check:**

1. **DATABASE_URL benar?**
   ```env
   # Format:
   DATABASE_URL="postgresql://user:password@host:5432/database"
   ```

2. **Database accessible?**
   ```bash
   # Test connection
   npx prisma db pull
   ```

3. **Prisma generated?**
   ```bash
   npx prisma generate
   ```

4. **Migrations applied?**
   ```bash
   npx prisma db push
   ```

### Port 5000 sudah digunakan, bagaimana?

**Opsi 1: Ubah port**
```env
# server/.env
PORT=5001
```

**Opsi 2: Matikan aplikasi lain**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

---

## 📱 Penggunaan Aplikasi

### Bagaimana cara membuat akun?

1. Klik **"Daftar"** di navbar
2. Isi form:
   - Nama lengkap
   - Email (harus valid & unique)
   - Password (min. 8 karakter)
3. Klik **"Daftar Sekarang"**
4. Otomatis login & redirect ke Dashboard

### Lupa password, bagaimana reset?

**Saat ini** fitur reset password belum ada di v1.0.

**Workaround:**
1. Admin bisa reset manual di database
2. Atau buat akun baru dengan email berbeda

**Coming soon** di v1.1: Email-based password reset

### Data tekanan darah saya tidak muncul di grafik?

**Check:**

1. **Sudah ada data?**
   - Minimal 2 data points untuk grafik
   - Lihat tabel "Pembacaan Terbaru"

2. **Filter tanggal?**
   - Pastikan data dalam range yang ditampilkan

3. **Refresh page**
   - Kadang perlu hard refresh (Ctrl+F5)

4. **Console error?**
   - Buka DevTools (F12) → Console
   - Screenshot error, kirim ke support

### Bagaimana cara menambah data tekanan darah?

**Opsi 1: Manual Entry**
1. Dashboard → tombol **"+ Tambah Pembacaan"**
2. Isi: Sistolik, Diastolik, Detak Jantung
3. Klik **"Simpan"**

**Opsi 2: IoT Simulator**
1. Menu **"IoT Simulator"**
2. Klik **"Generate Data Acak"** atau pilih skenario
3. Data otomatis masuk ke Dashboard

**Opsi 3: Real IoT Device (future)**
- Coming soon: Integrasi dengan smartwatch/BP monitor

### Alert Krisis Hipertensi muncul, apa yang harus dilakukan?

**🚨 PENTING:**

Alert muncul jika:
- Sistolik ≥ 180 mmHg, atau
- Diastolik ≥ 120 mmHg

**Langkah:**
1. **Duduk dan tenang** selama 5 menit
2. **Ukur ulang** tekanan darah
3. **Jika masih tinggi:**
   - 🏥 Segera hubungi dokter atau ke IGD
   - Jangan mengemudi sendiri
   - Bawa daftar obat yang dikonsumsi

**Ini BUKAN kondisi yang bisa diabaikan!**

### Bagaimana cara melihat riwayat kepatuhan obat?

1. Menu **"Kelola Obat"**
2. Scroll ke bawah → **"Statistik Kepatuhan"**
3. Lihat:
   - Persentase kepatuhan (Weekly/Monthly/Overall)
   - Jumlah: Tepat Waktu / Terlambat / Terlewat
   - Grafik tren kepatuhan

### AI memberikan rekomendasi yang tidak sesuai, kenapa?

**Kemungkinan:**

1. **Data masih sedikit** (<7 hari)
   - AI memberikan rekomendasi umum
   - Solusi: Tambahkan lebih banyak data

2. **Data tidak konsisten**
   - Input data secara rutin (2x sehari)
   - Jangan skip days

3. **Kondisi khusus tidak tercatat**
   - Laporkan efek samping obat
   - Update body condition (tidur, stres)

4. **AI limitation**
   - AI bukan dokter
   - Untuk advice spesifik, konsultasi dokter

### Bagaimana cara export data untuk kontrol dokter?

**v1.0** belum support export.

**Workaround:**
1. Screenshot dashboard & grafik
2. Print page via browser (Ctrl+P)
3. Manual copy data dari tabel

**Coming soon** v1.1:
- Export to PDF
- Export to Excel/CSV
- Email report to doctor

---

## 💻 Teknis & Development

### Tech stack apa yang digunakan?

**Frontend:**
- React 19.0.3
- Vite 5.4.8
- Tailwind CSS 3.4.13
- Recharts (visualisasi)
- React Router (routing)

**Backend:**
- Node.js 18+
- Express 4.21.2
- Prisma ORM 6.0.1
- PostgreSQL (Supabase)
- Google Gemini AI

Detail lengkap: [TECHNICAL-REPORT.md](TECHNICAL-REPORT.md)

### Bagaimana arsitektur aplikasi?

```
┌─────────────┐
│   Browser   │
│  (React)    │
└──────┬──────┘
       │ HTTP/HTTPS
       │
┌──────▼──────┐
│   Backend   │
│  (Express)  │
└──────┬──────┘
       │
   ┌───┴────┬──────────┐
   │        │          │
┌──▼──┐  ┌─▼────┐  ┌──▼──────┐
│ DB  │  │Gemini│  │ Cache   │
│(PG) │  │ API  │  │(Future) │
└─────┘  └──────┘  └─────────┘
```

**Alur:**
1. User interact di React frontend
2. Frontend call REST API (Express)
3. Backend query database (Prisma → PostgreSQL)
4. Backend call Gemini AI (jika perlu rekomendasi)
5. Response dikembalikan ke frontend
6. React render data

### Bagaimana cara menambah fitur baru?

**Contoh: Tambah fitur "Exercise Log"**

**1. Database Schema (server/prisma/schema.prisma):**
```prisma
model Exercise {
  id        Int      @id @default(autoincrement())
  userId    Int
  type      String   // e.g., "Walking", "Jogging"
  duration  Int      // minutes
  timestamp DateTime @default(now())
  user      User     @relation(fields: [userId], references: [id])
}
```

**2. API Route (server/routes/exerciseRoutes.js):**
```javascript
import express from 'express';
import { getExercises, createExercise } from '../controllers/exerciseController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();
router.get('/', authenticate, getExercises);
router.post('/', authenticate, createExercise);

export default router;
```

**3. Frontend Page (client/src/pages/Exercise.jsx):**
```jsx
export default function Exercise() {
  const [exercises, setExercises] = useState([]);
  
  useEffect(() => {
    // Fetch exercises from API
  }, []);
  
  return (
    <div>
      {/* UI for exercise log */}
    </div>
  );
}
```

**4. Add Route (client/src/App.jsx):**
```jsx
<Route path="/exercise" element={<Exercise />} />
```

Detail lengkap: [CONTRIBUTING.md](CONTRIBUTING.md)

### Bagaimana cara testing secara manual?

**Checklist:**

**Authentication:**
- [ ] Register user baru
- [ ] Login dengan user tersebut
- [ ] Akses protected route tanpa login (harus redirect)
- [ ] Logout

**Dashboard:**
- [ ] Data readings muncul
- [ ] Grafik ter-render dengan benar
- [ ] Statistik cards akurat
- [ ] Responsive di mobile

**Medications:**
- [ ] Tambah obat baru
- [ ] Edit obat existing
- [ ] Log minum obat
- [ ] Delete obat
- [ ] Adherence rate ter-kalkulasi

**IoT Simulator:**
- [ ] Generate random data
- [ ] Scenario buttons work
- [ ] Data masuk ke dashboard
- [ ] Alert triggered untuk crisis

**AI Assistant:**
- [ ] Chat send message
- [ ] AI response dalam <10 detik
- [ ] Recommendation based on data
- [ ] Error handling jika API down

### Bagaimana cara deploy ke production?

Detail lengkap ada di [DEPLOYMENT.md](DEPLOYMENT.md)

**TL;DR:**

**Backend (Railway):**
1. Push code ke GitHub
2. Connect repo di Railway
3. Set environment variables
4. Auto-deploy

**Frontend (Vercel):**
1. Push code ke GitHub
2. Import project di Vercel
3. Set `VITE_API_URL`
4. Auto-deploy

**Database (Supabase):**
1. Create project
2. Copy connection string
3. Run `npx prisma db push`

**Total waktu:** ~30 menit untuk full deployment

### Bagaimana cara berkontribusi?

1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Create Pull Request

Detail: [CONTRIBUTING.md](CONTRIBUTING.md)

---

## 🔒 Keamanan & Privasi

### Apakah data saya aman?

**Ya!** Kami implement:

- ✅ **Enkripsi**: HTTPS di production
- ✅ **Authentication**: JWT tokens
- ✅ **Password**: Hashed dengan bcrypt
- ✅ **Database**: Secure connection
- ✅ **API**: Rate limiting & validation
- ✅ **Hosting**: Trusted providers (Railway, Vercel)

Detail: [SECURITY.md](SECURITY.md)

### Apakah data saya dijual ke pihak ketiga?

**TIDAK!** Kami:
- ❌ Tidak menjual data
- ❌ Tidak share ke third-party tanpa consent
- ❌ Tidak gunakan untuk ads/marketing
- ✅ Data hanya untuk fitur aplikasi
- ✅ Anda bisa request delete data

### Bagaimana cara menghapus akun saya?

**Saat ini:** Hubungi admin via kelompok9@gmail.com

**Coming soon:** Self-service account deletion

**Data yang dihapus:**
- Profile user
- Semua blood pressure readings
- Semua medication data
- Semua logs & alerts
- **Permanen & irreversible**

### Siapa yang bisa akses data saya?

**Hanya:**
- ✅ **Anda** via login account
- ✅ **System admin** (untuk maintenance)
- ❌ User lain TIDAK bisa akses

**Tidak ada:**
- Public sharing
- Cross-user data access
- Unauthorized third-party

### Bagaimana jika terjadi data breach?

**Response Plan:**

1. **Immediate** (0-1 jam):
   - Isolate affected systems
   - Stop attack
   - Preserve evidence

2. **Assessment** (1-4 jam):
   - Determine scope
   - Identify compromised data
   - Assess user impact

3. **Notification** (24-72 jam):
   - Email semua affected users
   - Publish incident report
   - Provide guidance

4. **Recovery** (1-7 hari):
   - Deploy security patches
   - Reset credentials
   - Monitor for continued attacks

Detail: [SECURITY.md](SECURITY.md)

---

## 🔧 Troubleshooting

### "Network Error" di frontend, bagaimana fix?

**Check:**

1. **Backend running?**
   ```bash
   # Terminal backend
   npm run dev
   # Harus ada: "Server running on port 5000"
   ```

2. **API URL correct?**
   ```javascript
   // client/src/api/client.js
   const API_BASE_URL = 'http://localhost:5000/api';
   ```

3. **CORS issue?**
   ```javascript
   // server/index.js
   app.use(cors({
     origin: 'http://localhost:5173'
   }));
   ```

4. **Firewall blocking?**
   - Disable temporarily untuk test
   - Add exception untuk Node.js

### Grafik tidak muncul / blank

**Solutions:**

1. **Pastikan ada data**
   ```javascript
   console.log(readings); // Check di console
   ```

2. **Recharts installed?**
   ```bash
   cd client
   npm install recharts
   ```

3. **Chart container size**
   ```jsx
   <div style={{ width: '100%', height: 400 }}>
     <LineChart data={data}>
       {/* ... */}
     </LineChart>
   </div>
   ```

4. **Data format correct?**
   ```javascript
   // Harus array of objects
   const data = [
     { date: '2024-01-15', systolic: 120, diastolic: 80 },
     // ...
   ];
   ```

### "AI recommendation failed", kenapa?

**Penyebab:**

1. **API key invalid**
   - Verify di `.env`
   - Test: `echo $GEMINI_API_KEY`
   - Regenerate di Google AI Studio

2. **API quota exceeded**
   - Free tier: 60 req/min
   - Wait 1 menit, coba lagi
   - Check usage di dashboard Google

3. **Network timeout**
   - Increase timeout di axios config
   - Check internet connection

4. **Empty data**
   - AI butuh minimal 1 blood pressure reading
   - Add data dulu via simulator

### Mobile layout broken, kenapa?

**Common issues:**

1. **Viewport meta tag missing**
   ```html
   <!-- index.html -->
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   ```

2. **Fixed width containers**
   ```jsx
   {/* ❌ Bad */}
   <div style={{ width: 1200 }}>
   
   {/* ✅ Good */}
   <div className="w-full max-w-7xl mx-auto px-4">
   ```

3. **Text too large**
   ```jsx
   {/* Use responsive text */}
   <h1 className="text-3xl md:text-5xl lg:text-7xl">
   ```

4. **Cache issue**
   - Hard refresh: Ctrl+Shift+R
   - Clear browser cache

### Build production gagal

**Common errors:**

**1. "Module not found"**
```bash
# Delete node_modules
rm -rf node_modules package-lock.json
npm install
npm run build
```

**2. "Out of memory"**
```bash
# Increase Node memory
export NODE_OPTIONS="--max-old-space-size=4096"
npm run build
```

**3. "Type errors"**
```bash
# Skip type checking (temporary)
npm run build -- --skipLibCheck
```

**4. Environment variables**
```bash
# Make sure .env.production exists
VITE_API_URL=https://your-api.railway.app
```

---

## 🏥 Medis & Kesehatan

### Berapa batas normal tekanan darah?

**Kategori:**

| Kategori | Sistolik | Diastolik |
|----------|----------|-----------|
| **Normal** | <120 | <80 |
| **Elevated** | 120-129 | <80 |
| **Hipertensi Tk. 1** | 130-139 | 80-89 |
| **Hipertensi Tk. 2** | ≥140 | ≥90 |
| **Krisis** | ≥180 | ≥120 |

Sumber: American Heart Association (AHA)

### Kapan waktu terbaik mengukur tekanan darah?

**Rekomendasi:**

1. **Pagi hari:**
   - Sebelum sarapan
   - Sebelum minum obat
   - Setelah istirahat 5 menit

2. **Malam hari:**
   - Sebelum tidur
   - 2 jam setelah makan
   - Setelah istirahat 5 menit

**Tips:**
- Ukur di waktu yang sama setiap hari
- Hindari kafein 30 menit sebelum
- Jangan merokok 30 menit sebelum
- Duduk tenang, kaki tidak menyilang
- Lengan setinggi jantung

### Tekanan darah saya naik-turun, normal?

**Ya, normal!** Tekanan darah fluktuasi karena:

- ⏰ **Waktu**: Pagi lebih tinggi dari malam
- 🍽️ **Makanan**: Tinggi setelah makan asin
- 💪 **Aktivitas**: Tinggi setelah olahraga
- 😰 **Stres**: Tinggi saat stres/cemas
- 💊 **Obat**: Turun setelah minum obat
- ☕ **Kafein**: Tinggi setelah kopi

**Yang penting:** Lihat tren jangka panjang, bukan angka tunggal.

### Obat tekanan darah boleh skip sesekali?

**TIDAK BOLEH!**

**Risiko skip obat:**
- 📈 Tekanan darah naik drastis
- 💔 Risiko stroke & serangan jantung
- 🏥 Risiko komplikasi (ginjal, jantung, mata)
- 🔄 Efektivitas obat menurun

**Tips agar tidak lupa:**
- ⏰ Set alarm di ponsel
- 💊 Taruh obat di tempat terlihat
- 📱 Gunakan aplikasi reminder
- 👨‍👩‍👧 Minta keluarga mengingatkan

**Jika terlewat:**
- Minum segera jika ingat (dalam 12 jam)
- Jika sudah dekat jadwal berikutnya, skip
- **JANGAN double dose!**

### Diet apa yang bagus untuk hipertensi?

**DASH Diet** (Dietary Approaches to Stop Hypertension):

**✅ Perbanyak:**
- 🥗 Sayuran & buah (5-9 porsi/hari)
- 🌾 Whole grains (oat, quinoa, beras merah)
- 🐟 Ikan (salmon, tuna, makarel)
- 🥜 Kacang-kacangan & biji-bijian
- 🥛 Low-fat dairy

**❌ Hindari:**
- 🧂 Garam (<5g atau <1 sdt/hari)
- 🍔 Fast food & processed food
- 🥓 Daging merah berlebihan
- 🍰 Gula & makanan manis
- ☕ Kafein berlebihan (>2 cangkir/hari)
- 🍺 Alkohol

**Contoh menu sehari:**
- **Sarapan**: Oatmeal + pisang + almond
- **Snack**: Yogurt low-fat + buah
- **Makan siang**: Nasi merah + ikan panggang + sayur
- **Snack**: Kacang-kacangan
- **Makan malam**: Salad + ayam panggang

### Olahraga apa yang aman untuk hipertensi?

**Rekomendasi:**

**✅ Cardio (30 menit, 5x/minggu):**
- 🚶 Jalan cepat
- 🏃 Jogging ringan
- 🚴 Bersepeda
- 🏊 Berenang
- 💃 Aerobik low-impact

**✅ Strength (2-3x/minggu):**
- 🏋️ Light weights
- 🧘 Yoga
- 🤸 Pilates

**❌ Hindari:**
- 🏋️ Heavy weightlifting
- 🤼 Contact sports
- 🏃 Sprint intensif
- 🤽 Olahraga yang menahan nafas

**Tips:**
- Konsultasi dokter sebelum mulai program baru
- Start slow, increase gradually
- Monitor heart rate saat olahraga
- Stop jika pusing, sesak napas, atau nyeri dada

### Kapan harus ke dokter?

**🚨 SEGERA (IGD):**
- Sistolik ≥180 atau Diastolik ≥120
- Nyeri dada
- Sesak napas parah
- Sakit kepala parah tiba-tiba
- Pandangan kabur mendadak
- Bicara pelo / kesulitan berbicara

**📞 Konsultasi (1-2 hari):**
- Tekanan darah konsisten tinggi (≥140/90)
- Efek samping obat mengganggu
- Perubahan gejala
- Mau adjust obat atau dosis

**📅 Rutin (3-6 bulan):**
- Kontrol tekanan darah
- Cek fungsi ginjal, elektrolit
- Adjust treatment plan
- Monitor komplikasi

---

## 📞 Masih Ada Pertanyaan?

### Kontak Support

- **Email**: kelompok9@gmail.com
- **GitHub Issues**: [Link]
- **Response time**: 24-48 jam

### Resources Tambahan

- [INSTALASI.md](INSTALASI.md) - Setup guide
- [PANDUAN-PENGGUNA.md](PANDUAN-PENGGUNA.md) - User manual
- [API-DOCUMENTATION.md](API-DOCUMENTATION.md) - API docs
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy guide
- [CONTRIBUTING.md](CONTRIBUTING.md) - Contribution guide

### Community

- GitHub Discussions (Coming soon)
- Discord Server (Coming soon)
- WhatsApp Group (Coming soon)

---

<div align="center">

**Tidak menemukan jawaban? Silakan hubungi kami! 💬**

Made with ❤️ by Kelompok 9

</div>
