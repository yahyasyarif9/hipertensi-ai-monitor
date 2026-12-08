# 🚂 Fix Railway Deployment Error

## ❌ Error yang Terjadi:

```
Railpack failed to prepare the build.
Config Error: Set the service's Root Directory to the folder that holds 
the app you want to deploy, such as server or client.
```

**Penyebab:** Railway tidak tahu harus build folder `client` atau `server`

---

## ✅ Solusi: Set Root Directory ke `server`

### **Langkah-langkah:**

#### 1️⃣ Buka Railway Dashboard
- Login ke https://railway.app
- Pilih project **hipertensi-ai-monitor**

#### 2️⃣ Pilih Service yang Failed
- Click service yang ada label **FAILED**
- Atau buat service baru jika belum ada

#### 3️⃣ Masuk ke Settings
- Click icon **⚙️ Settings** di sidebar kiri

#### 4️⃣ Set Root Directory
Scroll ke bagian **"Service Settings"** atau **"Source"**:

**Root Directory:**
- Click **"Configure"** atau **"Edit"**
- Isi dengan: `server`
- Click **"Update"** atau **"Save"**

#### 5️⃣ Set Start Command (Optional tapi Recommended)
Masih di Settings:

**Start Command:**
- Click **"Configure"** atau **"Edit"**  
- Isi dengan: `node index.js`
- Click **"Update"** atau **"Save"**

#### 6️⃣ Set Environment Variables
Masih di Settings, scroll ke **"Variables"**:

**Tambahkan variables berikut:**

| Variable Name | Value |
|---------------|-------|
| `PORT` | `5000` |
| `DATABASE_URL` | `postgresql://...` (dari Supabase) |
| `GEMINI_API_KEY` | `AIzaSy...` (dari Google AI) |
| `NODE_ENV` | `production` |

**Cara add variable:**
1. Click **"+ New Variable"**
2. Isi Name & Value
3. Click **"Add"**
4. Ulangi untuk semua variables

#### 7️⃣ Redeploy
- Kembali ke tab **"Deployments"**
- Railway akan auto-redeploy karena ada push baru
- **ATAU** click **"Deploy"** button untuk manual trigger

#### 8️⃣ Tunggu Build Success
- Build akan berjalan ~2-5 menit
- Status akan berubah dari **Building** → **Deploying** → **Active**
- Jika success, akan ada **✅ ACTIVE** badge

---

## 🔍 Troubleshooting

### Error: "Cannot find module..."

**Penyebab:** Dependencies belum ter-install

**Solusi:**
1. Pastikan `package.json` ada di folder `server/`
2. Railway auto-run `npm install`
3. Check logs untuk lihat error detail

---

### Error: "Port already in use"

**Penyebab:** Railway assign port otomatis

**Solusi:** Pastikan server listening di `process.env.PORT`:

```javascript
// server/index.js
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

---

### Error: "Database connection failed"

**Penyebab:** DATABASE_URL belum di-set atau salah

**Solusi:**
1. Check environment variable `DATABASE_URL` di Railway
2. Pastikan format benar:
   ```
   postgresql://user:pass@host:5432/database
   ```
3. Test connection dari Supabase dashboard

---

### Error: "Prisma Client not generated"

**Penyebab:** Prisma generate belum jalan

**Solusi:** Add postinstall script di `server/package.json`:

```json
{
  "scripts": {
    "postinstall": "prisma generate"
  }
}
```

Sudah ditambahkan! Railway akan auto-run setelah `npm install`.

---

## 📊 Check Deployment Success

Setelah deploy success:

### 1. Get Public URL
- Di Railway dashboard → service Anda
- Bagian **"Settings"** → **"Domains"**
- Copy URL (contoh: `https://hipertensi-server.up.railway.app`)

### 2. Test API
Buka terminal dan test:

```bash
# Test health endpoint (if exists)
curl https://your-railway-url.up.railway.app/api/health

# Or test any endpoint
curl https://your-railway-url.up.railway.app/api/readings
```

Expected response: JSON (bukan error page)

---

## 🎯 Next Steps Setelah Backend Live

### 1. ✅ Save Backend URL
Copy URL Railway Anda, contoh:
```
https://hipertensi-server-production.up.railway.app
```

### 2. ✅ Deploy Frontend ke Vercel
Sekarang bisa deploy frontend karena backend sudah online:

**Di Vercel:**
- Root Directory: `client`
- Environment Variable:
  - `VITE_API_URL` = `https://your-railway-url.up.railway.app/api`

Ikuti panduan di `DEPLOY-VERCEL.md`

### 3. ✅ Update CORS di Backend
Edit `server/index.js`:

```javascript
app.use(cors({
  origin: [
    'http://localhost:5173', // local dev
    'https://your-vercel-app.vercel.app', // production frontend
  ],
  credentials: true
}));
```

Commit & push → Railway auto-redeploy.

---

## 📝 Configuration Summary

**Railway Service (Backend):**
- Root Directory: `server`
- Build Command: Auto (npm install)
- Start Command: `node index.js`
- Port: Auto-assigned by Railway
- Environment Variables:
  - PORT (optional, Railway auto-set)
  - DATABASE_URL (required)
  - GEMINI_API_KEY (required)
  - NODE_ENV=production

**Expected Behavior:**
```
npm install
→ prisma generate (via postinstall)
→ node index.js
→ Server listening on port $PORT
→ ✅ Deployment success
```

---

## 🆘 Still Having Issues?

### View Logs:
1. Railway Dashboard → Your Service
2. Click **"View Logs"** button
3. Look for error messages
4. Screenshot error
5. Send to me for troubleshooting

### Common Log Errors:

**"Module not found"**
→ Check package.json dependencies

**"Database connection timeout"**
→ Verify DATABASE_URL in environment variables

**"Port binding failed"**
→ Make sure using `process.env.PORT`

**"Prisma schema not found"**
→ Check root directory is `server/`

---

## 💡 Alternative: Create Separate Service for Each

Jika masih error, Anda bisa create 2 services terpisah:

**Service 1: Backend**
- Name: `hipertensi-backend`
- Root Directory: `server`
- Port: Auto

**Service 2: Frontend** (Optional, bisa pakai Vercel)
- Name: `hipertensi-frontend`
- Root Directory: `client`
- Build: `npm run build`

---

## 📞 Support

Jika masih stuck:
- Screenshot error di Railway logs
- Kirim ke: kelompok9@gmail.com
- Atau tanya saya dengan detail errornya

---

<div align="center">

**🚂 Railway akan auto-redeploy setiap push ke main! 🚀**

Made with ❤️ by Kelompok 9

</div>
