# 📋 Product Requirements Document (PRD)
# Sistem Pemantauan Hipertensi Berbasis AI

---

## 📖 Document Information

| Field | Value |
|-------|-------|
| **Product Name** | HealthsPharma - Hipertensi AI Monitor |
| **Version** | 1.0.0 |
| **Date** | November 2026 |
| **Team** | Kelompok 9 |
| **Document Owner** | Aqmar (Frontend Lead) |
| **Status** | ✅ Development Complete |

---

## 🎯 Executive Summary

**HealthsPharma Hipertensi AI Monitor** adalah aplikasi web untuk membantu penderita hipertensi memantau tekanan darah harian, mengatur kepatuhan minum obat, serta mendapatkan insight kesehatan personal dari AI berdasarkan riwayat data mereka.

**Teknologi:**
- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express.js
- **Database:** PostgreSQL (via Supabase)
- **AI:** Google Gemini API / Groq
- **Deployment:** TBD

---

## 👥 Target Users

### **Primary User: Pasien Hipertensi**
- **Age:** 40-70 tahun
- **Tech Literacy:** Medium (bisa pakai smartphone & web browser)
- **Pain Points:**
  - Lupa minum obat tepat waktu
  - Tidak tahu apakah tekanan darah mereka terkontrol
  - Bingung memahami data kesehatan
  - Sulit tracking kebiasaan yang mempengaruhi BP

### **Secondary User: Caregiver/Keluarga**
- Ingin monitor kondisi anggota keluarga
- Perlu data untuk dibawa ke dokter

---

## 🎯 Product Goals

### **Primary Goals:**
1. ✅ Memudahkan pasien monitor tekanan darah secara rutin
2. ✅ Meningkatkan kepatuhan minum obat (adherence rate)
3. ✅ Memberikan insight personal berbasis AI
4. ✅ Deteksi dini kondisi berbahaya (krisis hipertensi)

### **Success Metrics:**
- Adherence rate > 80%
- User retention > 70% setelah 30 hari
- Time to log medication < 10 seconds
- Dashboard load time < 2 seconds

---

## 🏗️ System Architecture

### **High-Level Architecture:**

```
┌─────────────────┐
│   React SPA     │  Frontend (Client)
│  Vite + Tailwind│
└────────┬────────┘
         │ HTTPS/REST API
         ▼
┌─────────────────┐
│  Express.js     │  Backend Server
│  Node.js        │
└────────┬────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌────────┐ ┌──────────┐
│Supabase│ │ Gemini   │  External Services
│PostgreS│ │ AI API   │
└────────┘ └──────────┘
```

### **Tech Stack:**

**Frontend:**
- React 18.3+
- React Router 6.26+
- Tailwind CSS 3.4+
- Recharts 2.12+ (data visualization)
- Lucide React (icons)

**Backend:**
- Express.js
- Prisma ORM
- PostgreSQL
- Google Gemini AI / Groq

---

## 📱 Features Overview

### **1. Landing Page (Home)**
- Hero section dengan value proposition
- Service cards (4 layanan utama)
- Features showcase (6 fitur)
- Call-to-action untuk mulai monitoring

### **2. Dashboard**
- Latest BP reading dengan visual
- Status kategori BP (color-coded)
- Alert banner untuk kondisi berbahaya
- Adherence progress (mingguan, bulanan, total)
- Quick stats (total readings, hari monitoring)
- Multi-parameter chart (BP, tidur, stres, obat)

### **3. Medications Management**
- Jadwal minum obat hari ini
- Form tambah jadwal obat baru
- Daftar obat yang dikonsumsi
- Form laporan efek samping
- Riwayat efek samping

### **4. IoT Simulator**
- Generate data acak (1 reading)
- Skenario preset (terkontrol, waspada, krisis)
- Time-travel seeder (7/14/30 hari)
- 3 pola data (fluktuatif, naik, turun)

### **5. AI Assistant**
- Chatbot untuk konsultasi kesehatan
- Rekomendasi personal berbasis riwayat
- Fase kematangan data (< 7 hari, 14-28 hari, > 30 hari)

---

## 📋 Detailed Feature Specifications

---

## Feature 1: Landing Page

### **1.1 Hero Section**

**Purpose:** Menarik perhatian user & explain value proposition

**Components:**
- Headline: "Healthcare, Delivered To Your Doorstep"
- Subheadline: Deskripsi singkat aplikasi
- CTA Buttons:
  - Primary: "Mulai Monitoring" → redirect ke `/dashboard`
  - Secondary: "Kelola Obat" → redirect ke `/obat`
- Trust Badges:
  - 100% Data Aman
  - Monitoring Real-time
  - Reminder Otomatis
- Hero Visual: Ilustrasi/gambar healthcare

**User Flow:**
1. User membuka aplikasi
2. Melihat hero section
3. Click CTA button
4. Masuk ke dashboard/medications

---

### **1.2 Services Section**

**Purpose:** Showcase 4 layanan utama

**Services:**
1. **Monitor Tekanan Darah**
   - Icon: Activity
   - Description: Pantau BP real-time dengan visualisasi
   - Link: `/dashboard`

2. **Kelola Obat**
   - Icon: Pill
   - Description: Jadwal minum obat & reminder otomatis
   - Link: `/obat`

3. **Simulator IoT**
   - Icon: Smartphone
   - Description: Integrasi dengan perangkat IoT
   - Link: `/simulator`

4. **Asisten AI**
   - Icon: Heart
   - Description: Rekomendasi cerdas & konsultasi
   - Link: `/asisten`

**Interaction:**
- Hover effect: Card elevate + shadow
- Click: Navigate to respective page

---

### **1.3 Features Section**

**Purpose:** Highlight 6 fitur unggulan

**Features:**
1. **Data Terenkripsi** - Keamanan data prioritas
2. **Notifikasi Pintar** - Reminder obat & alert BP tinggi
3. **Analisis Trend** - Grafik interaktif pola BP
4. **Laporan Kesehatan** - Riwayat lengkap untuk dokter
5. **Real-time Monitoring** - Pantau kondisi setiap saat
6. **Mobile Friendly** - Akses dari HP/tablet/komputer

**Layout:** 3 columns × 2 rows (desktop), 1 column (mobile)

---

## Feature 2: Dashboard

### **2.1 Latest Blood Pressure Reading**

**Purpose:** Tampilkan pembacaan BP terbaru

**Data Displayed:**
- Sistolik / Diastolik (mmHg) - font besar, prominent
- Nadi (bpm)
- Waktu pengukuran
- Kategori BP (badge color-coded):
  - Normal: Green
  - Prehipertensi: Yellow
  - Hipertensi Tk. 1: Orange
  - Hipertensi Tk. 2: Red
  - Krisis: Dark Red

**Visual Elements:**
- Large numbers (sistolik/diastolik)
- Category badge
- Zone gauge (visual BP zones)

**Data Source:** `GET /api/readings/latest?user_id=1`

**Empty State:** "Belum ada pengukuran. Generate data lewat Simulator IoT."

---

### **2.2 Alert Banner**

**Purpose:** Tampilkan peringatan kondisi berbahaya

**Alert Types:**
- **Waspada** (Warning): BP di atas normal (140/90)
  - Color: Yellow/Orange
  - Icon: Alert Triangle
- **Krisis Hipertensi** (Danger): BP sangat tinggi (180/120)
  - Color: Red
  - Icon: Alert Circle
  - Message: "BAHAYA! Segera konsultasi dokter!"

**Data Source:** `GET /api/alerts?user_id=1`

**Behavior:**
- Auto-dismiss setelah 10 detik (optional)
- Stack multiple alerts
- Click to dismiss manually

---

### **2.3 Adherence Progress**

**Purpose:** Tampilkan kepatuhan minum obat

**Metrics:**
- Minggu ini (%)
- Bulan ini (%)
- Keseluruhan (%)

**Visual:**
- Progress bar dengan color coding:
  - Green: ≥ 80%
  - Yellow: 60-79%
  - Red: < 60%
- Percentage number

**Data Source:** `GET /api/meds/adherence?user_id=1`

**CTA:** Button "Kelola Obat" → `/obat`

---

### **2.4 Quick Stats Cards**

**Purpose:** Statistik cepat monitoring

**Stats:**
1. **Total Pengukuran**
   - Icon: HeartPulse
   - Value: Count of readings
   - Color: Red

2. **Hari Monitoring**
   - Icon: Clock
   - Value: "30" (atau dynamic)
   - Color: Teal

3. **Dosis Tercatat**
   - Icon: CheckCircle
   - Value: Count of med logs
   - Color: Green

4. **Rata-rata BP**
   - Icon: TrendingUp
   - Value: "132/85" mmHg
   - Color: Orange

**Layout:** Grid 4 columns (desktop), 2 columns (tablet), 1 column (mobile)

---

### **2.5 Multi-Parameter Chart**

**Purpose:** Visualisasi korelasi data kesehatan

**Chart Type:** Line chart (Recharts)

**Parameters:**
- **Sistolik** (line, red)
- **Diastolik** (line, blue)
- **Nadi** (line, green)
- **Jam Tidur** (bar, purple) - optional overlay
- **Tingkat Stres** (area, yellow) - optional overlay
- **Kepatuhan Obat** (markers, teal) - show med logs

**X-Axis:** Waktu (tanggal)
**Y-Axis:** 
- Left: BP (mmHg)
- Right: Nadi (bpm)

**Interactions:**
- Hover tooltip: Show all values at that time
- Toggle legend: Show/hide parameters
- Zoom/pan: Optional

**Data Source:**
- `GET /api/readings?user_id=1&days=30`
- `GET /api/conditions?user_id=1&days=30`
- `GET /api/meds/logs?user_id=1&days=30`

**Time Range:** Default 30 hari, bisa filter 7/14/30 hari

---

## Feature 3: Medications Management

### **3.1 Today's Schedule**

**Purpose:** Tampilkan jadwal minum obat hari ini

**Data Displayed per Item:**
- Jam minum (HH:mm)
- Nama obat
- Dosis
- Status badge:
  - **Belum Minum:** No badge, show "Tandai Sudah Minum" button
  - **Tepat Waktu:** Green badge + CheckCircle icon
  - **Terlambat:** Yellow badge + Clock icon
  - **Terlewat:** Red badge + X icon

**Actions:**
- Button "Tandai Sudah Minum":
  - API: `POST /api/meds/log`
  - Body: `{ schedule_id, waktu_aktual }`
  - Effect: Update status badge, reload data

**Data Source:** `GET /api/meds/today?user_id=1`

**Layout:** Grid 2 columns (desktop), 1 column (mobile)

**Empty State:** "Belum ada jadwal. Tambahkan obat pertama di bawah."

---

### **3.2 Add Medication Form**

**Purpose:** Tambah jadwal obat baru

**Form Fields:**

1. **Nama Obat** (Text input, required)
   - Placeholder: "Contoh: Amlodipine"
   - Validation: Min 2 characters

2. **Dosis** (Text input, required)
   - Placeholder: "Contoh: 5 mg"
   - Validation: Min 1 character

3. **Jam Minum** (Time inputs, min 1, max unlimited)
   - Type: `<input type="time">`
   - Default: 1 input dengan value "08:00"
   - Button "+ Tambah jam lain": Add new time input
   - Button "X": Remove time input (if > 1)

**Submit Button:** "Simpan Jadwal"
- Icon: Plus
- API: `POST /api/meds`
- Body: `{ user_id, nama_obat, dosis, jam_minum: ["08:00", "20:00"] }`

**Success:** Show notification, clear form, reload data

**Error:** Show error message

---

### **3.3 My Medications List**

**Purpose:** Tampilkan daftar obat yang dikonsumsi

**Data Displayed per Item:**
- Nama obat
- Dosis
- Jadwal minum (comma separated times)
- Delete button (Trash icon)

**Actions:**
- **Delete Button:**
  - Confirmation: "Hapus [nama_obat] beserta jadwal dan lognya?"
  - API: `DELETE /api/meds/:med_id`
  - Effect: Remove from list, reload data

**Data Source:** `GET /api/meds?user_id=1`

**Layout:** Vertical list with cards

**Empty State:** "Belum ada obat."

---

### **3.4 Report Side Effects Form**

**Purpose:** Laporkan efek samping obat

**Form Fields:**

1. **Obat yang Dicurigai** (Select dropdown, required)
   - Options: List dari medications user
   - Format: "Nama Obat (Dosis)"

2. **Gejala** (Text input, required)
   - Placeholder: "Contoh: Pusing, batuk kering"

3. **Tingkat Keparahan** (Select dropdown, required)
   - Options: Ringan, Sedang, Berat

4. **Catatan** (Textarea, optional)
   - Placeholder: "Deskripsikan gejala lebih detail..."
   - Rows: 3

**Submit Button:** "Kirim Laporan"
- API: `POST /api/side-effects`
- Body: `{ user_id, med_id, jenis, keparahan, catatan }`

**Validation:**
- Disabled if no medications exist
- Show message: "Tambahkan obat dulu agar efek samping bisa dikaitkan."

---

### **3.5 Side Effects History**

**Purpose:** Riwayat efek samping yang dilaporkan

**Data Displayed per Item:**
- Jenis gejala (bold)
- Nama obat
- Tingkat keparahan (badge color-coded):
  - Ringan: Blue
  - Sedang: Yellow
  - Berat: Red
- Waktu kejadian (formatted)
- Catatan (italic, jika ada)

**Data Source:** `GET /api/side-effects?user_id=1`

**Layout:** Vertical list with rounded cards

**Empty State:** "Belum ada efek samping yang dilaporkan."

---

## Feature 4: IoT Simulator

### **4.1 Single Simulation**

**Purpose:** Generate 1 pembacaan BP sesuai skenario

**Buttons (4 scenarios):**

1. **Data Acak** 🎲
   - Skenario: `acak`
   - BP: Random 110-160 mmHg
   - Emoji/Icon: Dice

2. **Terkontrol** ✅
   - Skenario: `terkontrol`
   - BP: ~128/82 mmHg (normal)
   - Color: Green

3. **Waspada** ⚠️
   - Skenario: `waspada`
   - BP: ~150/95 mmHg (high)
   - Color: Yellow

4. **Krisis** 🚨
   - Skenario: `krisis`
   - BP: ~175/112 mmHg (very high)
   - Color: Red

**API:** `POST /api/iot/simulate?user_id=1&skenario={skenario}`

**Response Display:**
- Sistolik / Diastolik
- Nadi
- Kategori
- Alert (if any)

**Loading State:** Spinner + "Generating data..."

---

### **4.2 Time-Travel Seeder**

**Purpose:** Generate riwayat data 7/14/30 hari

**Patterns (3 options):**

1. **Fluktuatif** 📊
   - Pattern: Naik-turun seperti gelombang
   - Use case: Realistic data

2. **Naik** 📈
   - Pattern: BP meningkat setiap hari
   - Use case: Demo kondisi memburuk

3. **Turun** 📉
   - Pattern: BP menurun setiap hari
   - Use case: Demo kondisi membaik

**Duration (3 options per pattern):**
- 7 hari (14 readings: 2× per hari)
- 14 hari (28 readings)
- 30 hari (60 readings)

**Total Buttons:** 3 patterns × 3 durations = 9 buttons

**API:** `POST /api/iot/seed?user_id=1&days={days}&pattern={pattern}`

**Response Display:**
- Total readings created
- Total alerts created
- Alert breakdown (waspada vs krisis)
- Rata-rata sistolik
- Pattern & days used

**Warning:** "⚠️ Seeder akan menghapus data lama dan generate data baru!"

---

### **4.3 Result Display**

**Purpose:** Tampilkan hasil simulasi/seeder

**States:**

1. **Loading State:**
   - Spinner icon (rotating)
   - Text: "Generating data..."

2. **Success State:**
   - Green background
   - Icon: CheckCircle
   - Title: "Berhasil Generate Data!"
   - Data cards showing results
   - Expandable JSON (for developers)

3. **Error State:**
   - Red background
   - Icon: X Circle
   - Error message
   - Troubleshooting hint

---

## Feature 5: AI Assistant

### **5.1 AI Chatbot**

**Purpose:** Konsultasi kesehatan dengan AI

**Components:**
- **Input Textarea:**
  - Placeholder: "Tulis pertanyaanmu di sini..."
  - Rows: 4
  - Auto-resize

- **Submit Button:**
  - Text: "Kirim" (normal), "Memproses..." (loading)
  - Disabled while loading

- **Response Display:**
  - Title: "Respons AI:"
  - Text content (formatted)
  - Markdown support (optional)

**API:** `POST /api/ai/chat`
**Body:** `{ user_id, prompt }`

**Use Cases:**
- "Apa penyebab tekanan darah tinggi?"
- "Menu diet DASH untuk hipertensi?"
- "Kapan harus ke dokter?"
- "Efek samping obat Amlodipine?"

**Component:** `AIChat.jsx` (by Oryza)

---

### **5.2 AI Recommendation**

**Purpose:** Rekomendasi personal berbasis riwayat

**Display:**
- **Fase Data:**
  - < 7 hari: "Fase Awal"
  - 7-28 hari: "Fase Tren"
  - \> 30 hari: "Fase Personal"

- **Jumlah Data Dipakai:** Count of readings used

- **Rekomendasi List:**
  - Bullet points
  - Actionable items
  - Personalized advice

**API:** `GET /api/ai/recommendation?user_id=1`

**Response Format:**
```json
{
  "fase_data": { "fase": "Fase Personal" },
  "jumlah_data_dipakai": 60,
  "rekomendasi": [
    "Tidur Anda kurang (rata-rata 5 jam). Target 7-8 jam.",
    "Tingkat stres tinggi. Coba meditasi 10 menit/hari.",
    "Kepatuhan obat bagus (95%)! Terus pertahankan."
  ]
}
```

**Component:** `Recommendation.jsx` (by Oryza)

---

## 🎨 UI/UX Design

### **Design System**

**Color Palette:**
- **Primary:** Teal (#0D8E7F) - Trust, healthcare
- **Success:** Green (#16A34A) - Positive, healthy
- **Warning:** Orange (#F59E0B) - Caution
- **Danger:** Red (#DC2626) - Alert, critical
- **Background:** Light gray (#F8FAFB)
- **Text:** Dark blue-gray (#0F2A2D)

**Typography:**
- **Font Family:** Inter (Google Fonts)
- **Headings:** Bold, 24-48px
- **Body:** Regular, 14-16px
- **Small:** 12-14px

**Spacing:**
- **Unit:** 4px base
- **Small:** 8px (2 units)
- **Medium:** 16px (4 units)
- **Large:** 24px (6 units)

**Components:**
- **Cards:** Rounded corners (16px), subtle shadow
- **Buttons:** 
  - Primary: Teal background, white text
  - Secondary: White background, teal border
  - Ghost: Transparent, border
- **Badges:** Rounded pill, color-coded
- **Forms:** Bordered inputs, focus ring

---

## 📊 Data Model

### **Key Entities:**

1. **User**
   - user_id, nama, email, usia, tinggi_cm, riwayat_penyakit

2. **HealthReading**
   - reading_id, user_id, waktu, sistolik, diastolik, nadi, kategori

3. **BodyCondition**
   - condition_id, user_id, tanggal, berat_kg, tidur_jam, langkah, stres_level, asupan_garam_level, gejala

4. **Medication**
   - med_id, user_id, nama_obat, dosis

5. **MedSchedule**
   - schedule_id, med_id, jam_minum

6. **MedLog**
   - log_id, schedule_id, user_id, tanggal, waktu_aktual, status

7. **SideEffect**
   - effect_id, med_id, user_id, waktu, jenis, keparahan, catatan

8. **Alert**
   - alert_id, user_id, reading_id, level, pesan, waktu

9. **Recommendation**
   - rec_id, user_id, dibuat, sumber, isi, jumlah_data_dipakai

---

## 🔄 User Flows

### **Flow 1: First Time User**
1. Open app → Landing page
2. Click "Mulai Monitoring" → Dashboard
3. See empty state → "Generate data lewat Simulator"
4. Navigate to Simulator → Generate seeder 30 hari
5. Back to Dashboard → See data & charts
6. Navigate to Medications → Add first medication
7. Set schedule → Confirm
8. See today's schedule

### **Flow 2: Daily Usage**
1. Open app → Dashboard
2. Check latest BP reading
3. See alert (if any)
4. Navigate to Medications
5. Check today's schedule
6. Mark medication as taken
7. View adherence progress

### **Flow 3: AI Consultation**
1. Navigate to AI Assistant
2. Read recommendation
3. Type question in chatbot
4. Submit
5. Read AI response
6. Ask follow-up questions

---

## 🧪 Testing Requirements

### **Unit Testing:**
- API endpoints (Jest + Supertest)
- Utility functions (bp.js, series.js)
- Form validation

### **Integration Testing:**
- API → Database flow
- Frontend → Backend API calls
- Authentication flow

### **E2E Testing:**
- User flows (Cypress/Playwright)
- Mobile responsive
- Browser compatibility

### **Performance Testing:**
- Dashboard load time < 2s
- API response time < 500ms
- Chart rendering < 1s

---

## 🚀 Deployment

### **Environment:**
- **Development:** http://localhost:5173 (frontend), http://localhost:5000 (backend)
- **Staging:** TBD
- **Production:** TBD

### **CI/CD:**
- GitHub Actions
- Auto-deploy on merge to `main`
- Run tests before deploy

---

## 📈 Future Enhancements

### **Phase 2 (Future):**
- [ ] Real IoT device integration (Bluetooth BP monitor)
- [ ] Mobile app (React Native)
- [ ] Multi-user family accounts
- [ ] Doctor portal untuk review data pasien
- [ ] Export data ke PDF
- [ ] Reminder notifications (Push/Email/SMS)
- [ ] Multi-language support
- [ ] Dark mode
- [ ] Offline mode (PWA)
- [ ] Integration with health insurance
- [ ] Medication delivery service
- [ ] Telemedicine video call

---

## 📚 Documentation

### **Developer Docs:**
- API Documentation: `server/ENDPOINT-DOCS.md`
- RND Documentation: `client/RND-UI-REDESIGN.md`
- README: `README.md`

### **User Docs:**
- User Guide: TBD
- FAQ: TBD
- Video Tutorial: TBD

---

## 👥 Team & Responsibilities

| Name | Role | Responsibilities |
|------|------|-----------------|
| **Haidar Dare Snowy** | Backend Core | Database, Auth, Medication APIs |
| **Farida** | IoT Simulator | Simulator, Seeder, Rule Engine |
| **Oryza** | AI Engineer | Gemini integration, Chatbot, Recommendation |
| **Akmar** | Frontend Lead | UI/UX, Dashboard, Charts, Integration |

---

## 📅 Timeline

| Phase | Duration | Status |
|-------|----------|--------|
| Planning & Design | Week 1-2 | ✅ Complete |
| Backend Development | Week 3-4 | ✅ Complete |
| Frontend Development | Week 5-6 | ✅ Complete |
| Integration | Week 7 | ✅ Complete |
| Testing | Week 8 | 🔄 In Progress |
| Deployment | Week 9 | ⏳ Pending |
| Demo/Presentation | Week 10 | ⏳ Pending |

---

## ✅ Acceptance Criteria

### **Minimum Viable Product (MVP):**
- [x] User dapat melihat dashboard dengan data BP
- [x] User dapat menambah jadwal obat
- [x] User dapat log minum obat
- [x] User dapat generate data simulator
- [x] User dapat melihat grafik trend BP
- [x] User dapat konsultasi dengan AI
- [x] Responsive design (mobile & desktop)
- [x] Data tersimpan di database
- [ ] Deploy ke production server
- [ ] User testing dengan 5+ users

---

## 📞 Support & Contact

**Technical Support:** Team Kelompok 9
**GitHub Repository:** https://github.com/yahyasyarif9/hipertensi-ai-monitor
**Branch Strategy:** `main` (stable), `dev` (development), `feat/*` (features)

---

## 📝 Change Log

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Nov 2026 | Initial PRD - All core features complete |

---

**Document Status:** ✅ **APPROVED**

**Next Steps:**
1. User testing
2. Bug fixes
3. Performance optimization
4. Production deployment
5. User documentation

---

_This PRD is a living document and will be updated as the product evolves._
