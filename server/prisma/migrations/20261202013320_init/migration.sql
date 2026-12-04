-- CreateTable
CREATE TABLE "User" (
    "user_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nama" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL DEFAULT '123456',
    "usia" INTEGER NOT NULL,
    "tinggi_cm" REAL NOT NULL,
    "riwayat_penyakit" TEXT,
    "gaya_hidup" TEXT
);

-- CreateTable
CREATE TABLE "HealthReading" (
    "reading_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "waktu" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sistolik" INTEGER NOT NULL,
    "diastolik" INTEGER NOT NULL,
    "nadi" INTEGER NOT NULL,
    "kategori" TEXT NOT NULL,
    "sumber" TEXT NOT NULL DEFAULT 'simulasi_iot',
    CONSTRAINT "HealthReading_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "BodyCondition" (
    "condition_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "tanggal" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "berat_kg" REAL NOT NULL,
    "tidur_jam" REAL NOT NULL,
    "langkah" INTEGER NOT NULL,
    "stres_level" INTEGER NOT NULL,
    "asupan_garam_level" INTEGER NOT NULL,
    "gejala" TEXT,
    CONSTRAINT "BodyCondition_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Medication" (
    "med_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "nama_obat" TEXT NOT NULL,
    "dosis" TEXT NOT NULL,
    CONSTRAINT "Medication_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MedSchedule" (
    "schedule_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "med_id" INTEGER NOT NULL,
    "jam_minum" TEXT NOT NULL,
    CONSTRAINT "MedSchedule_med_id_fkey" FOREIGN KEY ("med_id") REFERENCES "Medication" ("med_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MedLog" (
    "log_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "schedule_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "tanggal" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "waktu_aktual" DATETIME,
    "status" TEXT NOT NULL,
    CONSTRAINT "MedLog_schedule_id_fkey" FOREIGN KEY ("schedule_id") REFERENCES "MedSchedule" ("schedule_id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "MedLog_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "SideEffect" (
    "effect_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "med_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "waktu" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "jenis" TEXT NOT NULL,
    "keparahan" TEXT NOT NULL,
    "catatan" TEXT,
    CONSTRAINT "SideEffect_med_id_fkey" FOREIGN KEY ("med_id") REFERENCES "Medication" ("med_id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "SideEffect_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "AdherenceSummary" (
    "summary_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "periode" TEXT NOT NULL,
    "mulai" DATETIME NOT NULL,
    "selesai" DATETIME NOT NULL,
    "persen_kepatuhan" REAL NOT NULL,
    CONSTRAINT "AdherenceSummary_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Alert" (
    "alert_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "reading_id" INTEGER NOT NULL,
    "level" TEXT NOT NULL,
    "pesan" TEXT NOT NULL,
    "waktu" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Alert_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Alert_reading_id_fkey" FOREIGN KEY ("reading_id") REFERENCES "HealthReading" ("reading_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "rec_id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "user_id" INTEGER NOT NULL,
    "dibuat" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sumber" TEXT NOT NULL,
    "isi" TEXT NOT NULL,
    "jumlah_data_dipakai" INTEGER NOT NULL,
    "fase_data" TEXT,
    CONSTRAINT "Recommendation_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User" ("user_id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
