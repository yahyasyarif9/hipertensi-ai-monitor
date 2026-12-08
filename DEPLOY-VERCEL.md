# 🚀 Panduan Deploy Frontend ke Vercel

## ✅ Persiapan Sudah Selesai

Build production sudah berhasil! File-file berikut sudah dibuat:
- ✅ `client/.env.production` - Production environment variables
- ✅ `client/vercel.json` - Vercel configuration
- ✅ `client/dist/` - Production build files

---

## 📋 Langkah-langkah Deploy

### Opsi 1: Deploy via Vercel Dashboard (Paling Mudah - RECOMMENDED)

#### 1. Persiapkan Backend URL

**PENTING:** Sebelum deploy frontend, Anda perlu backend URL.

**Jika backend belum di-deploy:**
1. Deploy backend ke Railway terlebih dahulu (lihat DEPLOYMENT.md)
2. Dapatkan URL backend (contoh: `https://hipertensi-server.up.railway.app`)
3. Lanjut ke langkah 2

**Jika backend sudah di-deploy:**
- Skip langkah ini, langsung ke langkah 2

---

#### 2. Push Code ke GitHub

```bash
# Dari root project
cd d:\PW\hipertensi-ai-monitor

# Add semua file baru
git add .

# Commit
git commit -m "feat: add Vercel deployment config and documentation"

# Push ke GitHub (ganti 'main' dengan branch Anda jika berbeda)
git push origin main
```

---

#### 3. Deploy ke Vercel

**A. Buat Akun Vercel:**
1. Buka https://vercel.com
2. Klik **"Sign Up"**
3. Pilih **"Continue with GitHub"**
4. Authorize Vercel untuk akses GitHub

**B. Import Project:**
1. Di Vercel Dashboard, klik **"Add New..."** → **"Project"**
2. Pilih repository **"hipertensi-ai-monitor"**
3. Klik **"Import"**

**C. Configure Project:**

**Root Directory:**
- Klik **"Edit"** di Root Directory
- Set ke: `client`
- Klik **"Continue"**

**Framework Preset:**
- Auto-detect: **Vite** ✅
- Build Command: `npm run build` (auto-filled)
- Output Directory: `dist` (auto-filled)
- Install Command: `npm install` (auto-filled)

**Environment Variables:**
1. Klik **"Environment Variables"**
2. Add variable:
   - **Name**: `VITE_API_URL`
   - **Value**: `https://your-backend-url.railway.app/api` (ganti dengan backend URL Anda)
3. Add variable (optional):
   - **Name**: `VITE_USE_MOCK`
   - **Value**: `false`
4. Add variable (optional):
   - **Name**: `VITE_DEMO_USER_ID`
   - **Value**: `1`

**D. Deploy:**
1. Klik **"Deploy"**
2. Tunggu proses build (1-3 menit)
3. ✅ Deploy success!

---

#### 4. Test Aplikasi

Setelah deploy berhasil:
1. Vercel akan berikan URL: `https://your-project-name.vercel.app`
2. Klik URL untuk buka aplikasi
3. Test fitur-fitur:
   - ✅ Home page load
   - ✅ Login/Register
   - ✅ Dashboard (harus connect ke backend)
   - ✅ Medications page
   - ✅ IoT Simulator
   - ✅ AI Assistant

---

### Opsi 2: Deploy via Vercel CLI

#### 1. Install Vercel CLI

```bash
npm install -g vercel
```

#### 2. Login ke Vercel

```bash
vercel login
```

Follow prompts untuk login via email/GitHub.

#### 3. Deploy

```bash
# Dari folder client
cd d:\PW\hipertensi-ai-monitor\client

# Deploy
vercel
```

**Jawab pertanyaan:**
- Set up and deploy: **Y**
- Which scope: Pilih account Anda
- Link to existing project: **N** (untuk first deploy)
- Project name: `hipertensi-ai-monitor` (atau nama lain)
- In which directory is your code located: `./` (sudah di folder client)
- Want to override settings: **Y**
- Build Command: `npm run build`
- Output Directory: `dist`
- Development Command: `npm run dev`

**Set Environment Variables:**
```bash
vercel env add VITE_API_URL production
# Paste backend URL: https://your-backend-url.railway.app/api

vercel env add VITE_USE_MOCK production
# Value: false
```

**Deploy to Production:**
```bash
vercel --prod
```

---

## 🔧 Troubleshooting

### Error: "API request failed"

**Penyebab:** Backend URL salah atau backend tidak running

**Solusi:**
1. Verify backend URL di Vercel Dashboard → Settings → Environment Variables
2. Test backend: `curl https://your-backend-url.railway.app/api/health`
3. Update VITE_API_URL jika perlu
4. Redeploy: Vercel Dashboard → Deployments → [Latest] → "Redeploy"

---

### Error: "404 Not Found" saat reload page

**Penyebab:** Vercel tidak redirect semua route ke index.html

**Solusi:**
Pastikan `vercel.json` ada dengan config rewrites (sudah dibuat):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Jika masih error:
1. Commit `vercel.json`
2. Push ke GitHub
3. Vercel auto-redeploy

---

### Error: Build failed

**Check logs di Vercel Dashboard → Deployments → [Failed] → View Function Logs**

**Common issues:**
1. **Missing dependencies**: `npm install` di local, commit `package-lock.json`
2. **Build errors**: Fix error di local dengan `npm run build` dulu
3. **Environment variables**: Pastikan semua env vars sudah di-set

---

### Environment Variables tidak ter-apply

**Solusi:**
1. Vercel Dashboard → Settings → Environment Variables
2. Verify semua variables ada
3. Click **"Redeploy"** di Deployments tab
4. **PENTING:** Environment variables hanya apply saat build, bukan runtime

---

## 🔄 Auto-Deploy Setup

Vercel sudah auto-setup:
- ✅ Push ke `main` branch → auto-deploy production
- ✅ Push ke branch lain → auto-deploy preview
- ✅ Pull request → auto-deploy preview dengan comment URL

---

## 🌐 Custom Domain (Optional)

### Tambah Custom Domain:

1. **Beli domain** di Namecheap/GoDaddy/dll (atau pakai yang sudah ada)

2. **Di Vercel:**
   - Settings → Domains
   - Add domain: `your-domain.com`
   - Follow instructions

3. **Di Domain Registrar:**
   - Add DNS record:
     ```
     Type: CNAME
     Name: www
     Value: cname.vercel-dns.com
     ```
   - Add DNS record (untuk root domain):
     ```
     Type: A
     Name: @
     Value: 76.76.21.21
     ```

4. **Tunggu propagasi** (5-30 menit)

5. ✅ Domain ready! `https://your-domain.com`

---

## 📊 Monitoring & Analytics

### View Deployment Analytics:

1. Vercel Dashboard → Analytics
2. Metrics available:
   - Page views
   - Unique visitors
   - Top pages
   - Countries
   - Devices
   - Performance metrics

### View Logs:

1. Vercel Dashboard → Deployments → [Deployment]
2. Click **"View Function Logs"**
3. See build logs & runtime logs

---

## 🔄 Update Deployment

### Auto-Deploy (Recommended):

```bash
# Edit code
# Commit changes
git add .
git commit -m "feat: add new feature"
git push origin main

# Vercel auto-deploy dalam 1-3 menit
```

### Manual Redeploy:

1. Vercel Dashboard
2. Deployments tab
3. Latest deployment → **"⋮"** menu → **"Redeploy"**

---

## 📝 Deployment Checklist

Sebelum deploy, pastikan:

- [x] Build production success (`npm run build`)
- [x] Backend sudah di-deploy & accessible
- [x] Backend URL sudah benar di `.env.production`
- [x] CORS di backend allow frontend domain
- [x] Code sudah di-commit & push ke GitHub
- [x] vercel.json sudah ada
- [ ] Environment variables di Vercel sudah di-set
- [ ] Deploy ke Vercel
- [ ] Test semua fitur di production
- [ ] Update README.md dengan production URL

---

## 🎉 Setelah Deploy Success

### Share URL Anda:

**Frontend**: `https://your-project-name.vercel.app`
**Backend**: `https://your-backend-name.railway.app`

### Next Steps:

1. ✅ Update README.md dengan production URLs
2. ✅ Test semua fitur
3. ✅ Share ke dosen/client
4. ✅ Add to portfolio
5. ✅ Post di LinkedIn/sosial media

---

## 💰 Vercel Free Tier Limits

- **Bandwidth**: 100 GB/month
- **Build time**: 100 hours/month
- **Deployments**: Unlimited
- **Team members**: 1 (hobby plan)
- **Custom domains**: Unlimited

**Cukup untuk:**
- Portfolio projects ✅
- Class assignments ✅
- Small production apps ✅
- 1000+ users/month ✅

---

## 📞 Support

Jika ada masalah deployment:
- 📧 Email: kelompok9@gmail.com
- 📚 Vercel Docs: https://vercel.com/docs
- 💬 Vercel Support: https://vercel.com/support

---

## 🔗 Useful Links

- **Vercel Dashboard**: https://vercel.com/dashboard
- **Vercel Docs**: https://vercel.com/docs
- **Vite Deployment**: https://vitejs.dev/guide/static-deploy.html
- **React Router Deployment**: https://reactrouter.com/en/main/guides/deploying

---

<div align="center">

**🚀 Happy Deploying! 🎉**

Your app will be live in minutes!

Made with ❤️ by Kelompok 9

</div>
