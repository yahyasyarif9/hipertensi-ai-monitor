# 📖 Panduan Pengguna - Hipertensi AI Monitor

## 👋 Selamat Datang!

Hipertensi AI Monitor adalah aplikasi web untuk membantu Anda memantau tekanan darah, mengelola obat, dan mendapatkan rekomendasi kesehatan personal dari AI.

---

## 🏠 Halaman Beranda (Home)

### Fitur:
- **Hero Section**: Informasi utama tentang aplikasi
- **Layanan Kami**: 4 layanan utama yang tersedia
  - Pantau Tekanan Darah
  - Kelola Obat Harian
  - Rekomendasi AI Personal
  - Simulasi Data IoT
- **Call-to-Action**: Tombol untuk mulai menggunakan aplikasi

### Cara Menggunakan:
1. Klik tombol **"Mulai Sekarang"** untuk registrasi
2. Atau klik **"Pelajari Lebih Lanjut"** untuk info detail
3. Navigasi ke halaman lain via menu di header

---

## 🔐 Halaman Login & Register

### Registrasi Akun Baru

1. Klik **"Daftar"** di header atau dari halaman login
2. Isi form registrasi:
   - **Nama Lengkap**: Nama Anda (min. 3 karakter)
   - **Email**: Email valid (contoh: nama@email.com)
   - **Password**: Password kuat (min. 8 karakter)
   - **Konfirmasi Password**: Harus sama dengan password
3. Klik tombol **"Daftar Sekarang"**
4. Jika berhasil, Anda akan dialihkan ke Dashboard

### Login

1. Klik **"Masuk"** di header
2. Isi kredensial:
   - **Email**: Email yang sudah terdaftar
   - **Password**: Password Anda
3. Klik tombol **"Masuk"**
4. Jika berhasil, masuk ke Dashboard

**Tips Keamanan:**
- Jangan bagikan password ke siapapun
- Gunakan kombinasi huruf besar, kecil, angka, dan simbol
- Logout setelah selesai menggunakan aplikasi

---

## 📊 Dashboard Utama

Dashboard adalah pusat kontrol aplikasi Anda. Di sini Anda bisa melihat:

### 1. Kartu Statistik (4 Cards di atas)
- **Total Pembacaan**: Jumlah data tekanan darah tercatat
- **Pembacaan Hari Ini**: Data hari ini
- **Tingkat Kepatuhan Obat**: Persentase minum obat tepat waktu
- **Alert Aktif**: Peringatan kesehatan yang perlu diperhatikan

### 2. Grafik Tren Tekanan Darah
- **Garis Merah**: Tekanan Sistolik (atas)
- **Garis Biru**: Tekanan Diastolik (bawah)
- **Sumbu X**: Tanggal/waktu
- **Sumbu Y**: Nilai tekanan (mmHg)

**Cara Membaca:**
- Normal: Sistolik <120, Diastolik <80
- Pra-Hipertensi: Sistolik 120-139, Diastolik 80-89
- Hipertensi Tingkat 1: Sistolik 140-159, Diastolik 90-99
- Hipertensi Tingkat 2: Sistolik ≥160, Diastolik ≥100

### 3. Pembacaan Terbaru
Tabel yang menampilkan 5 data terakhir dengan kolom:
- Tanggal & Waktu
- Sistolik / Diastolik
- Detak Jantung
- Kategori (Normal/Tinggi/dll)
- Status Alert

### 4. Panel Rekomendasi AI
- Rekomendasi berdasarkan riwayat data Anda
- Saran diet, olahraga, dan perubahan gaya hidup
- Terupdate otomatis saat ada data baru

---

## 💊 Halaman Kelola Obat (Medications)

### Fitur Utama:

#### 1. Daftar Obat Aktif
Menampilkan semua obat yang sedang Anda konsumsi dengan info:
- Nama obat
- Dosis (contoh: 10mg)
- Frekuensi (contoh: 2x sehari)
- Jadwal minum (contoh: 08:00, 20:00)
- Status terakhir

#### 2. Tambah Obat Baru
Klik tombol **"+ Tambah Obat Baru"** lalu isi:
- **Nama Obat**: Contoh "Amlodipine"
- **Dosis**: Contoh "10mg"
- **Frekuensi**: Pilih 1x, 2x, atau 3x sehari
- **Waktu**: Set jam minum obat
- **Catatan**: Info tambahan (opsional)

#### 3. Catat Minum Obat
- Klik tombol **"Sudah Minum"** pada kartu obat
- Sistem akan mencatat waktu dan status (Tepat Waktu/Terlambat)
- Statistik kepatuhan akan terupdate otomatis

#### 4. Lapor Efek Samping
Jika mengalami efek samping:
1. Klik tombol **"Lapor Efek Samping"**
2. Pilih obat yang menyebabkan efek samping
3. Jelaskan gejala yang dialami
4. Tingkat keparahan (Ringan/Sedang/Berat)
5. Kirim laporan

**Catatan Penting:**
- Jangan hentikan obat tanpa konsultasi dokter
- Efek samping serius segera hubungi dokter
- Set alarm ponsel untuk pengingat minum obat

---

## 🔌 Halaman IoT Simulator

Halaman ini untuk **simulasi data** sensor tekanan darah otomatis (untuk testing dan demo).

### Fitur:

#### 1. Generate Data Random
- Klik **"Generate Data Acak"**
- Sistem akan membuat 1 data tekanan darah dengan nilai realistis
- Data langsung masuk ke Dashboard

#### 2. Skenario Demo
Tombol cepat untuk generate data dengan pola tertentu:
- **Kondisi Normal**: Sistolik 110-120, Diastolik 70-80
- **Pra-Hipertensi**: Sistolik 120-139, Diastolik 80-89
- **Hipertensi Tingkat 1**: Sistolik 140-159, Diastolik 90-99
- **Krisis Hipertensi**: Sistolik ≥180, Diastolik ≥120

#### 3. Time Travel Seeder
Generate data historis untuk testing AI:
- **7 Hari**: Data 1 minggu terakhir
- **14 Hari**: Data 2 minggu terakhir
- **30 Hari**: Data 1 bulan terakhir

Data historis membantu AI memberikan rekomendasi lebih akurat.

**Kapan Menggunakan:**
- Testing aplikasi tanpa alat fisik
- Demo untuk presentasi
- Melatih model AI dengan data sample

---

## 🤖 Halaman AI Assistant

Chat langsung dengan AI untuk pertanyaan kesehatan.

### Cara Menggunakan:

1. Ketik pertanyaan di kolom chat, contoh:
   - "Kenapa tekanan darah saya naik terus?"
   - "Apa saja makanan yang baik untuk hipertensi?"
   - "Berapa batas normal tekanan darah?"
   - "Kapan saya harus ke dokter?"

2. Klik tombol **"Kirim"** atau tekan Enter

3. AI akan menganalisis:
   - Riwayat tekanan darah Anda
   - Data kepatuhan obat
   - Pola tidur dan stres (jika ada data IoT)
   - Efek samping yang pernah dilaporkan

4. AI memberikan jawaban personal berdasarkan data Anda

### Contoh Pertanyaan yang Bisa Dijawab:
- ✅ Rekomendasi diet DASH
- ✅ Olahraga yang aman untuk hipertensi
- ✅ Interpretasi hasil tekanan darah
- ✅ Risiko komplikasi
- ✅ Tips manajemen stres

### Yang TIDAK Bisa Dijawab:
- ❌ Diagnosis penyakit (harus ke dokter)
- ❌ Resep obat (harus dari dokter)
- ❌ Penghentian obat (konsultasi dokter dulu)

**Disclaimer:**
AI Assistant adalah alat bantu informasi, bukan pengganti konsultasi dokter. Untuk keputusan medis, selalu konsultasi dengan tenaga kesehatan profesional.

---

## 📈 Tips Memaksimalkan Aplikasi

### 1. Input Data Rutin
- Catat tekanan darah minimal 2x sehari (pagi & malam)
- Waktu terbaik: pagi setelah bangun, malam sebelum tidur
- Istirahat 5 menit sebelum ukur tekanan darah

### 2. Konsisten Minum Obat
- Set alarm pengingat di ponsel
- Simpan obat di tempat mudah terlihat
- Catat setiap kali minum obat di aplikasi

### 3. Manfaatkan AI
- Tanyakan hal yang tidak Anda mengerti
- Minta saran perubahan gaya hidup
- Gunakan rekomendasi untuk diskusi dengan dokter

### 4. Monitor Tren, Bukan Angka Tunggal
- Jangan panik jika 1-2x hasil tinggi
- Yang penting adalah tren jangka panjang
- Grafik membantu melihat pola secara keseluruhan

### 5. Backup Data
- Export data secara berkala (fitur upcoming)
- Simpan screenshot grafik untuk kontrol dokter
- Catat juga di buku harian sebagai backup

---

## ⚠️ Peringatan Alert

### Jenis-jenis Alert:

#### 🔴 Alert Merah (Darurat)
- **Krisis Hipertensi**: Sistolik ≥180 atau Diastolik ≥120
- **Tindakan**: Segera hubungi dokter atau IGD
- Jangan menunggu, ini kondisi darurat!

#### 🟡 Alert Kuning (Perhatian)
- **Hipertensi Tingkat 2**: Sistolik 160-179 atau Diastolik 100-119
- **Tindakan**: Konsultasi dokter dalam 1-2 hari
- Jaga pola makan dan istirahat

#### 🟢 Alert Hijau (Informasi)
- **Pra-Hipertensi**: Sistolik 120-139 atau Diastolik 80-89
- **Tindakan**: Mulai ubah gaya hidup
- Kurangi garam, olahraga teratur

---

## 🔐 Keamanan & Privasi

### Data Anda Aman:
- ✅ Enkripsi end-to-end
- ✅ Tidak dijual ke pihak ketiga
- ✅ Sesuai standar HIPAA/ISO 27001
- ✅ Backup otomatis setiap hari

### Tips Keamanan:
- Jangan login di komputer publik
- Logout setelah selesai
- Ganti password secara berkala
- Aktifkan 2FA jika tersedia

---

## 🆘 Bantuan & Support

### Jika Mengalami Masalah:

1. **Cek FAQ** di bagian bawah aplikasi
2. **Email**: kelompok9@gmail.com
3. **WhatsApp**: [Nomor support]
4. **Jam Operasional**: Senin-Jumat 09:00-17:00 WIB

### Laporan Bug:
Jika menemukan error atau bug, mohon laporkan dengan detail:
- Screenshot error
- Langkah yang dilakukan
- Browser & versi
- Waktu terjadinya

---

## 📱 Responsive Design

Aplikasi bisa diakses dari:
- 💻 **Desktop/Laptop**: Tampilan lengkap semua fitur
- 📱 **Mobile Phone**: Optimized untuk layar kecil
- 📱 **Tablet**: Tampilan medium yang nyaman

### Rekomendasi Browser:
- ✅ Chrome (terbaru)
- ✅ Firefox (terbaru)
- ✅ Safari (iOS 12+)
- ✅ Edge (terbaru)

---

## 🎯 Kesimpulan

Hipertensi AI Monitor membantu Anda:
- 📊 Memantau tekanan darah secara teratur
- 💊 Mengelola jadwal minum obat
- 🤖 Mendapat rekomendasi personal dari AI
- ⚠️ Deteksi dini kondisi berbahaya
- 📈 Melihat tren kesehatan jangka panjang

**Ingat:** Aplikasi ini adalah alat bantu, bukan pengganti dokter. Selalu konsultasi dengan tenaga kesehatan profesional untuk keputusan medis.

---

**Terima kasih telah menggunakan Hipertensi AI Monitor! 💙**

Tetap sehat dan pantau tekanan darah Anda secara rutin! 🏥
