# 🚀 Panduan Deployment - Hipertensi AI Monitor

Panduan lengkap untuk deploy aplikasi ke production.

---

## 📋 Prasyarat Deployment

Sebelum deploy, pastikan:
- ✅ Semua fitur sudah ditest di local
- ✅ Database migrations sudah berjalan
- ✅ Environment variables sudah disiapkan
- ✅ Build production berhasil tanpa error
- ✅ API keys (Gemini, Database) sudah valid

---

## 🗄️ Database (PostgreSQL via Supabase)

### Setup Supabase

1. **Buat Akun**: Daftar di https://supabase.com (gratis)

2. **Create New Project**:
   - Organization: Pilih/buat organization
   - Project Name: `hipertensi-ai-monitor`
   - Database Password: Simpan password ini!
   - Region: `Southeast Asia (Singapore)` untuk latensi rendah

3. **Get Connection String**:
   - Buka project → Settings → Database
   - Copy `Connection string` mode `Transaction`
   - Format: `postgresql://postgres:[YOUR-PASSWORD]@[HOST]:5432/postgres`

4. **Run Migrations**:
```bash
cd server
# Set DATABASE_URL di .env
DATABASE_URL="postgresql://postgres:[password]@[host]:5432/postgres"

# Generate Prisma Client
npx prisma generate

# Push schema ke Supabase
npx prisma db push
```

5. **Verify Database**:
   - Buka Supabase Dashboard → Table Editor
   - Pastikan semua tabel sudah ter-create (User, BloodPressure, Medication, dll)

---

## 🖥️ Backend Deployment (Railway)

### Kenapa Railway?
- ✅ Gratis untuk starter (500 jam/bulan)
- ✅ Auto-deploy dari GitHub
- ✅ Support environment variables
- ✅ Logs & monitoring built-in

### Langkah Deploy:

#### 1. Persiapan Repository

```bash
# Pastikan code sudah di-commit
git add .
git commit -m "Prepare for production deployment"
git push origin main
```

#### 2. Create Railway Project

1. Buka https://railway.app
2. Sign in dengan GitHub
3. Click **"New Project"**
4. Pilih **"Deploy from GitHub repo"**
5. Authorize Railway → pilih repository `hipertensi-ai-monitor`
6. Railway akan auto-detect sebagai Node.js app

#### 3. Configure Environment Variables

Di Railway dashboard:
1. Pilih service `server`
2. Tab **"Variables"**
3. Add variables:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:[password]@[host]:5432/postgres
GEMINI_API_KEY=AIzaSy...
NODE_ENV=production
```

#### 4. Configure Build Settings

1. Tab **"Settings"**
2. **Root Directory**: `server`
3. **Build Command**: (kosongkan, Railway auto-detect)
4. **Start Command**: `node index.js`

#### 5. Deploy

- Railway akan auto-deploy setelah setup
- Monitor logs di tab **"Deployments"**
- Setelah success, copy **Public URL** (contoh: `https://hipertensi-server.up.railway.app`)

#### 6. Test API

```bash
curl https://your-railway-url.up.railway.app/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "API is running"
}
```

---

## 🌐 Frontend Deployment (Vercel)

### Kenapa Vercel?
- ✅ Gratis unlimited untuk hobby projects
- ✅ Auto SSL/HTTPS
- ✅ CDN global untuk performance
- ✅ Instant rollback jika ada masalah

### Langkah Deploy:

#### 1. Update API Base URL

Edit `client/src/api/client.js`:

```javascript
// Ganti localhost dengan Railway URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://your-railway-url.up.railway.app/api';

export default API_BASE_URL;
```

#### 2. Create `.env` di Client

Buat file `client/.env`:

```env
VITE_API_URL=https://your-railway-url.up.railway.app/api
```

#### 3. Test Build Locally

```bash
cd client
npm run build
```

Pastikan build success tanpa error.

#### 4. Deploy ke Vercel

**Opsi A: Via Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy dari folder client
cd client
vercel --prod
```

Follow prompts:
- Project name: `hipertensi-ai-monitor`
- Framework preset: `Vite`
- Build command: `npm run build`
- Output directory: `dist`

**Opsi B: Via Vercel Dashboard**

1. Buka https://vercel.com
2. Sign in dengan GitHub
3. Click **"New Project"**
4. Import repository `hipertensi-ai-monitor`
5. Configure project:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. **Environment Variables**:
   ```
   VITE_API_URL=https://your-railway-url.up.railway.app/api
   ```
7. Click **"Deploy"**

#### 5. Custom Domain (Opsional)

1. Beli domain di Namecheap/GoDaddy
2. Di Vercel: Settings → Domains
3. Add domain: `hipertensi-monitor.com`
4. Update DNS di domain registrar:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```
5. Tunggu propagasi (5-30 menit)

---

## 🔐 CORS Configuration

Update `server/index.js` untuk allow frontend domain:

```javascript
import cors from 'cors';

const allowedOrigins = [
  'http://localhost:5173',
  'https://hipertensi-ai-monitor.vercel.app',
  'https://your-custom-domain.com'
];

app.use(cors({
  origin: function(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));
```

Commit dan push → Railway auto-redeploy.

---

## 🔄 CI/CD Pipeline

### Auto-Deploy on Git Push

**Railway** dan **Vercel** sudah support auto-deploy:
- Push ke branch `main` → auto-deploy production
- Push ke branch lain → auto-deploy preview environment

### GitHub Actions (Optional)

Buat `.github/workflows/deploy.yml` untuk automated testing:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: cd server && npm install
      - name: Run tests
        run: cd server && npm test

  test-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      - name: Install dependencies
        run: cd client && npm install
      - name: Build
        run: cd client && npm run build
```

---

## 📊 Monitoring & Logging

### Railway Logs

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# View logs
railway logs
```

### Vercel Logs

Dashboard → Project → Functions → View Logs

### Error Tracking (Sentry - Optional)

1. Daftar di https://sentry.io
2. Create new project: `hipertensi-ai-monitor`
3. Install SDK:

**Backend:**
```bash
cd server
npm install @sentry/node
```

```javascript
// server/index.js
import * as Sentry from '@sentry/node';

Sentry.init({
  dsn: 'your-sentry-dsn',
  environment: 'production'
});
```

**Frontend:**
```bash
cd client
npm install @sentry/react
```

```javascript
// client/src/main.jsx
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: 'your-sentry-dsn',
  environment: 'production'
});
```

---

## 🔒 Security Checklist

Sebelum go-live, pastikan:

### Backend Security
- ✅ Environment variables tidak di-commit ke Git
- ✅ CORS configured dengan whitelist domain
- ✅ JWT secret strong & random
- ✅ Rate limiting enabled
- ✅ Input validation semua endpoint
- ✅ SQL injection prevention (Prisma sudah handle)
- ✅ HTTPS only (Railway/Vercel auto-provide)

### Frontend Security
- ✅ API keys tidak exposed di client code
- ✅ HTTPS only
- ✅ XSS prevention (React auto-escape)
- ✅ CSP headers configured

### Database Security
- ✅ Strong password
- ✅ Connection pooling enabled
- ✅ Backup otomatis (Supabase auto-backup daily)
- ✅ Read-only user untuk analytics (optional)

---

## 🧪 Post-Deployment Testing

### Checklist Test Production:

1. **Authentication**
   - ✅ Register user baru
   - ✅ Login dengan credentials
   - ✅ Logout

2. **Dashboard**
   - ✅ Lihat data readings
   - ✅ Grafik muncul dengan benar
   - ✅ Statistik akurat

3. **Medications**
   - ✅ Tambah obat baru
   - ✅ Log minum obat
   - ✅ Lihat adherence rate

4. **IoT Simulator**
   - ✅ Generate random data
   - ✅ Scenario generation
   - ✅ Time travel seeder

5. **AI Assistant**
   - ✅ Chat dengan AI
   - ✅ Get recommendations
   - ✅ Response time <5 detik

6. **Responsive Design**
   - ✅ Test di mobile (Chrome DevTools)
   - ✅ Test di tablet
   - ✅ Test di desktop

7. **Performance**
   - ✅ Lighthouse score >90
   - ✅ First Contentful Paint <1.5s
   - ✅ Time to Interactive <3.5s

---

## 🚨 Troubleshooting Production

### Issue: "API request failed"

**Diagnosis:**
```bash
# Check Railway logs
railway logs

# Test API directly
curl -X POST https://your-api.railway.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"test123"}'
```

**Solutions:**
- Verifikasi CORS settings
- Check environment variables
- Verify DATABASE_URL connection

### Issue: "Gemini API not working"

**Diagnosis:**
```bash
# Test API key
curl -X POST https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_KEY \
  -H "Content-Type: application/json" \
  -d '{"contents":[{"parts":[{"text":"Test"}]}]}'
```

**Solutions:**
- Verifikasi API key masih valid
- Check quota di Google AI Studio
- Fallback ke response pre-defined jika API down

### Issue: "Database connection timeout"

**Solutions:**
- Check Supabase status: https://status.supabase.com
- Verify connection pooling settings
- Increase timeout di Prisma config

---

## 💰 Cost Estimation

### Free Tier Limits:

| Service | Free Tier | Cost if Exceed |
|---------|-----------|----------------|
| **Supabase** | 500MB database, 2GB bandwidth | $25/month (Pro) |
| **Railway** | 500 execution hours/month | $5/month per 100 hours |
| **Vercel** | Unlimited deployments | $20/month (Pro) |
| **Gemini API** | 60 requests/minute | Gratis (saat ini) |

### Estimasi Biaya untuk 100 Users Aktif:
- Database: $0 (dalam free tier)
- Backend: $0 (500 jam cukup)
- Frontend: $0 (unlimited)
- **Total: $0/bulan** 🎉

### Upgrade Path (1000+ users):
- Supabase Pro: $25/month
- Railway Scale: ~$20/month
- **Total: ~$45/month**

---

## 📈 Scaling Considerations

### Jika user bertambah:

1. **Database Optimization**
   - Add indexes pada query frequent
   - Connection pooling (PgBouncer)
   - Read replicas untuk analytics

2. **Backend Scaling**
   - Horizontal scaling (Railway auto-scale)
   - Redis cache untuk session
   - Queue system untuk AI requests (Bull/BullMQ)

3. **Frontend Optimization**
   - Code splitting
   - Lazy loading components
   - Service Worker untuk offline support

4. **CDN**
   - Vercel sudah include CDN global
   - Cloudflare untuk additional DDoS protection

---

## 🔄 Backup & Recovery

### Database Backup

Supabase auto-backup daily, tapi buat manual backup juga:

```bash
# Export database
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d).sql

# Restore dari backup
psql $DATABASE_URL < backup_20240115.sql
```

### Code Backup

- Main: GitHub repository
- Fallback: GitLab mirror
- Local: Clone di multiple machines

---

## 📞 Support & Maintenance

### Weekly Tasks:
- ✅ Check error logs
- ✅ Monitor API quota (Gemini)
- ✅ Review user feedback

### Monthly Tasks:
- ✅ Update dependencies (`npm update`)
- ✅ Security audit (`npm audit`)
- ✅ Database backup verification
- ✅ Performance optimization

### Emergency Contacts:
- **Railway Support**: https://railway.app/help
- **Vercel Support**: https://vercel.com/support
- **Supabase Support**: https://supabase.com/support

---

## 🎉 Launch Checklist

Sebelum announce ke public:

- ✅ All features tested di production
- ✅ Domain custom sudah setup (optional)
- ✅ Analytics installed (Google Analytics)
- ✅ SEO metadata configured
- ✅ Favicon & PWA icons
- ✅ Terms of Service & Privacy Policy
- ✅ Contact/Support page
- ✅ User documentation published
- ✅ Demo account created untuk testing
- ✅ Announcement draft ready (sosmed, blog, dll)

---

## 🚀 Post-Launch

### Marketing:
1. Post di LinkedIn/Facebook/Instagram
2. Submit ke Product Hunt
3. Post di forum kesehatan Indonesia
4. Email ke dosen/mentor untuk feedback
5. Buat video demo di YouTube

### Iterate:
- Collect user feedback
- Monitor analytics
- Fix bugs ASAP
- Plan next features

---

**Selamat! Aplikasi Anda sudah LIVE! 🎊**

Share URL production Anda:
- Frontend: https://hipertensi-ai-monitor.vercel.app
- API: https://hipertensi-server.railway.app

**Good luck! 🚀**
