# 📐 RND - UI Redesign Custom (Research & Development)

> **Dokumentasi lengkap untuk mengganti UI/UX dengan desain custom**
> 
> **Author:** Aqmar (Frontend Lead)  
> **Date:** November 2026  
> **Purpose:** Panduan refactoring UI dengan desain SVG custom

---

## 📋 Table of Contents

1. [Struktur Aplikasi Saat Ini](#struktur-aplikasi-saat-ini)
2. [Komponen yang Perlu Diubah](#komponen-yang-perlu-diubah)
3. [Design System Saat Ini](#design-system-saat-ini)
4. [Panduan Penggantian UI](#panduan-penggantian-ui)
5. [File SVG Integration](#file-svg-integration)
6. [Styling & Theming](#styling--theming)
7. [Checklist Refactoring](#checklist-refactoring)

---

## 1. Struktur Aplikasi Saat Ini

### **File Structure:**

```
client/src/
├── App.jsx                      # Main app routing
├── main.jsx                     # Entry point
├── index.css                    # Global styles & Tailwind
│
├── pages/                       # Halaman utama
│   ├── Home.jsx                 # Landing page (hero section)
│   ├── Dashboard.jsx            # Dashboard monitoring
│   ├── Medications.jsx          # Manajemen obat
│   ├── AIAssistant.jsx          # AI Chat & Recommendation
│   ├── IoTSimulator.jsx         # Simulator IoT panel
│   └── Placeholder.jsx          # Template kosong
│
├── components/                  # Reusable components
│   ├── Layout.jsx               # Header + Navigation + Footer
│   ├── AlertBanner.jsx          # Banner peringatan
│   ├── MultiParamChart.jsx      # Grafik Recharts
│   ├── ZoneGauge.jsx            # Visual BP zones
│   ├── ui.jsx                   # UI utilities (Loading, Empty, etc)
│   ├── AIChat.jsx               # AI Chatbot (Oryza)
│   └── recommendation.jsx       # AI Recommendation (Oryza)
│
├── api/                         # API integration
│   ├── client.js                # API calls handler
│   └── mock.js                  # Mock data for dev
│
├── lib/                         # Helper functions
│   ├── bp.js                    # Blood pressure categories
│   ├── series.js                # Data processing for charts
│   └── useFetch.js              # Custom React hook
│
└── assets/                      # Static files
    └── hero.png                 # Hero image (placeholder)
```

---

## 2. Komponen yang Perlu Diubah

### **Priority 1: Core UI Components (WAJIB)**

#### **A. Layout & Navigation**
📄 **File:** `components/Layout.jsx`

**Fungsi:**
- Top header dengan logo & menu
- Horizontal navigation bar
- Mobile bottom navigation

**Yang Perlu Diganti:**
- Logo HealthsPharma → Logo custom Anda
- Header background & styling
- Navigation menu design
- Mobile nav layout

**Data Props:** None (static layout)

---

#### **B. Landing Page (Home)**
📄 **File:** `pages/Home.jsx`

**Fungsi:**
- Hero section dengan headline
- Service cards (4 cards)
- Features section (6 features)
- CTA sections

**Yang Perlu Diganti:**
- Hero section design → SVG background custom
- Service cards layout & icons
- Features grid design
- Typography & spacing

**Data Props:** Static content (bisa diubah langsung di file)

---

#### **C. Dashboard**
📄 **File:** `pages/Dashboard.jsx`

**Fungsi:**
- Blood pressure card (latest reading)
- Adherence progress bars
- Alert banner
- Quick stats (4 cards)
- Multi-parameter chart

**Yang Perlu Diganti:**
- Card design & shadows
- Progress bar styling
- Stats cards layout
- Color scheme

**Data Props:**
```javascript
{
  latest: { sistolik, diastolik, nadi, waktu, kategori },
  adherence: { mingguan, bulanan, total },
  alerts: [],
  readings: []
}
```

---

#### **D. Medications**
📄 **File:** `pages/Medications.jsx`

**Fungsi:**
- Today's schedule (cards)
- Add medication form
- My medications list
- Side effects form & history

**Yang Perlu Diganti:**
- Form input styling
- Button design
- Card/list layout
- Badge design

**Data Props:**
```javascript
{
  today: [{ schedule_id, nama_obat, dosis, jam_minum, status }],
  meds: [{ med_id, nama_obat, dosis, schedules: [] }],
  effects: [{ effect_id, jenis, keparahan, waktu, catatan }]
}
```

---

#### **E. IoT Simulator**
📄 **File:** `pages/IoTSimulator.jsx`

**Fungsi:**
- Simulation buttons (4 buttons)
- Seeder buttons (3 patterns × 3 durations)
- Result display

**Yang Perlu Diganti:**
- Button grid layout
- Icon/emoji design
- Result card styling

**Data Props:**
```javascript
{
  result: { type, data: { sistolik, diastolik, ... } },
  loading: boolean,
  error: string
}
```

---

### **Priority 2: Reusable Components (OPTIONAL)**

#### **F. Alert Banner**
📄 **File:** `components/AlertBanner.jsx`

**Fungsi:** Display alerts dari backend

**Yang Perlu Diganti:**
- Banner design (warning/danger variants)
- Icon design
- Animation entrance

---

#### **G. Multi-Parameter Chart**
📄 **File:** `components/MultiParamChart.jsx`

**Fungsi:** Grafik Recharts untuk korelasi data

**Yang Perlu Diganti:**
- Chart colors
- Tooltip design
- Legend styling

**Library:** Recharts (dokumentasi: https://recharts.org)

---

#### **H. Zone Gauge**
📄 **File:** `components/ZoneGauge.jsx`

**Fungsi:** Visual BP zones (normal, pre-hypertension, etc)

**Yang Perlu Diganti:**
- Gauge design (bisa ganti dengan SVG custom)
- Color zones
- Animation

---

## 3. Design System Saat Ini

### **A. Color Palette**
📄 **File:** `tailwind.config.js`

```javascript
colors: {
  ink: '#0F2A2D',           // Text primary
  paper: '#F8FAFB',         // Background
  line: '#E2E8F0',          // Borders
  muted: '#64748B',         // Text secondary
  
  brand: {
    DEFAULT: '#0D8E7F',     // Primary color (Teal)
    dark: '#0A7166',
    darker: '#085A51',
    soft: '#E0F5F2',
    light: '#B8EDE7'
  },
  
  alarm: {
    DEFAULT: '#DC2626',     // Red for alerts
    soft: '#FEE2E2'
  },
  
  success: {
    DEFAULT: '#16A34A',     // Green
    soft: '#DCFCE7'
  },
  
  warning: {
    DEFAULT: '#F59E0B',     // Orange
    soft: '#FEF3C7'
  }
}
```

**Cara Mengganti:**
1. Edit `tailwind.config.js`
2. Ganti hex values dengan color palette Anda
3. Run `npm run dev` untuk apply changes

---

### **B. Typography**
📄 **File:** `index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

font-family: {
  display: ['"Inter"', 'system-ui', 'sans-serif'],
  sans: ['"Inter"', 'system-ui', 'sans-serif'],
}
```

**Cara Mengganti:**
1. Import font Anda di `index.css`
2. Update `tailwind.config.js` → `fontFamily`
3. Apply class `font-display` atau `font-sans` di components

---

### **C. Component Classes**
📄 **File:** `index.css`

```css
/* Buttons */
.btn-primary { ... }
.btn-secondary { ... }
.btn-ghost { ... }
.btn-icon { ... }

/* Forms */
.field { ... }
.label { ... }

/* Cards */
.panel { ... }
.card { ... }

/* Badges */
.badge { ... }
.badge-success { ... }
.badge-warning { ... }
.badge-danger { ... }
```

**Cara Mengganti:**
1. Edit class definitions di `index.css`
2. Atau buat custom classes baru
3. Apply di components

---

## 4. Panduan Penggantian UI

### **Metode 1: Replace Component by Component**

#### **Step-by-step:**

1. **Backup dulu:**
   ```bash
   cd client/src/pages
   cp Dashboard.jsx Dashboard.jsx.backup
   ```

2. **Edit component:**
   - Open `Dashboard.jsx`
   - Ganti layout HTML/JSX
   - Ganti styling classes
   - Keep data logic (useState, useEffect, API calls)

3. **Test:**
   ```bash
   npm run dev
   ```

4. **Commit jika sudah oke:**
   ```bash
   git add Dashboard.jsx
   git commit -m "redesign: update Dashboard UI"
   ```

---

### **Metode 2: Create New Design System**

#### **Step-by-step:**

1. **Buat folder baru untuk komponen custom:**
   ```bash
   mkdir client/src/components/custom
   ```

2. **Buat design system file:**
   ```bash
   touch client/src/styles/design-system.css
   ```

3. **Import di `index.css`:**
   ```css
   @import './styles/design-system.css';
   ```

4. **Buat components baru dengan naming jelas:**
   ```
   components/custom/
   ├── CustomCard.jsx
   ├── CustomButton.jsx
   ├── CustomForm.jsx
   └── CustomNav.jsx
   ```

5. **Replace gradually di pages:**
   ```jsx
   // Old
   import { Card } from '../components/ui';
   
   // New
   import CustomCard from '../components/custom/CustomCard';
   ```

---

## 5. File SVG Integration

### **Cara 1: Import SVG as React Component**

```jsx
// 1. Put SVG file in assets/
client/src/assets/hero-bg.svg

// 2. Import di component
import HeroBg from '../assets/hero-bg.svg?react';

// 3. Use as component
<HeroBg className="w-full h-full" />
```

---

### **Cara 2: Inline SVG**

```jsx
export default function CustomIcon() {
  return (
    <svg 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M..." fill="currentColor" />
    </svg>
  );
}
```

---

### **Cara 3: Background Image**

```css
.hero-section {
  background-image: url('/assets/hero-bg.svg');
  background-size: cover;
  background-position: center;
}
```

---

### **Cara 4: Dynamic SVG dengan Props**

```jsx
export default function DynamicIcon({ color = "currentColor", size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M..." fill={color} />
    </svg>
  );
}

// Usage
<DynamicIcon color="#0D8E7F" size={32} />
```

---

## 6. Styling & Theming

### **A. Tailwind Custom Classes**

Edit `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      // Custom colors
      colors: {
        'custom-primary': '#YOUR_HEX',
        'custom-secondary': '#YOUR_HEX',
      },
      
      // Custom spacing
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
      
      // Custom border radius
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      
      // Custom shadows
      boxShadow: {
        'custom': '0 4px 20px rgba(0, 0, 0, 0.1)',
      },
      
      // Custom animations
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
      },
      keyframes: {
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    }
  }
}
```

---

### **B. CSS Variables untuk Dynamic Theming**

**File:** `index.css`

```css
:root {
  /* Light mode */
  --color-primary: #0D8E7F;
  --color-background: #F8FAFB;
  --color-text: #0F2A2D;
  --color-border: #E2E8F0;
  
  /* Spacing */
  --spacing-unit: 0.25rem;
  --spacing-xs: calc(var(--spacing-unit) * 2);
  --spacing-sm: calc(var(--spacing-unit) * 3);
  --spacing-md: calc(var(--spacing-unit) * 4);
  --spacing-lg: calc(var(--spacing-unit) * 6);
  
  /* Border radius */
  --radius-sm: 0.5rem;
  --radius-md: 0.75rem;
  --radius-lg: 1rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 4px 12px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.12);
}

/* Dark mode (optional) */
[data-theme="dark"] {
  --color-primary: #10B99E;
  --color-background: #1A1A1A;
  --color-text: #F8FAFB;
  --color-border: #2D2D2D;
}

/* Usage in components */
.custom-card {
  background: var(--color-background);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-md);
}
```

---

## 7. Checklist Refactoring

### **Phase 1: Preparation**
- [ ] Backup semua file existing
- [ ] Buat branch baru: `git checkout -b feat/ui-redesign-custom`
- [ ] Setup design system baru (colors, fonts, spacing)
- [ ] Prepare semua assets SVG

### **Phase 2: Core Components**
- [ ] Update Layout (header, navigation, footer)
- [ ] Update Landing Page (Home.jsx)
- [ ] Update Dashboard (Dashboard.jsx)
- [ ] Update Medications (Medications.jsx)
- [ ] Update IoTSimulator (IoTSimulator.jsx)

### **Phase 3: Reusable Components**
- [ ] Update AlertBanner styling
- [ ] Update MultiParamChart colors
- [ ] Update ZoneGauge design
- [ ] Update UI utilities (Loading, Empty, Error states)

### **Phase 4: Fine-tuning**
- [ ] Test responsive design (mobile, tablet, desktop)
- [ ] Test all interactive elements (buttons, forms, modals)
- [ ] Test API integration (data masih muncul dengan benar)
- [ ] Optimize performance (lazy loading, code splitting)

### **Phase 5: Testing & Deploy**
- [ ] Browser testing (Chrome, Firefox, Safari)
- [ ] Accessibility testing (keyboard navigation, screen reader)
- [ ] Performance testing (Lighthouse score)
- [ ] Commit & push to GitHub
- [ ] Create Pull Request ke branch `dev`
- [ ] Merge after review

---

## 8. Tips & Best Practices

### **A. Jangan Ubah Logic, Hanya UI**

```jsx
// ❌ JANGAN UBAH INI
const { data, loading, error } = useFetch(load, []);
const handleSubmit = async (e) => { ... };

// ✅ UBAH INI AJA
return (
  <div className="OLD-STYLING">  {/* Ganti ke NEW-STYLING */}
    <button className="btn-primary">  {/* Ganti ke custom-button */}
```

---

### **B. Keep Data Props Sama**

```jsx
// Component harus tetap terima props yang sama
function Dashboard({ data, loading, error }) {
  // UI bisa beda, tapi props tetap
}
```

---

### **C. Test Incrementally**

```bash
# Jangan ganti semua sekaligus!
# Ganti 1 component → test → commit → next

git add pages/Dashboard.jsx
git commit -m "redesign: update Dashboard UI"
# Test dulu, baru lanjut ke component berikutnya
```

---

### **D. Use Component Composition**

```jsx
// Buat custom components reusable
function CustomCard({ children, variant = "default" }) {
  const styles = {
    default: "bg-white border border-gray-200",
    highlight: "bg-gradient-to-r from-teal-50 to-blue-50",
  };
  
  return (
    <div className={`rounded-xl p-6 ${styles[variant]}`}>
      {children}
    </div>
  );
}

// Use di banyak tempat
<CustomCard variant="highlight">
  <h2>Content here</h2>
</CustomCard>
```

---

### **E. Version Control**

```bash
# Buat branch baru untuk redesign
git checkout -b feat/ui-redesign-custom

# Commit setiap milestone
git add .
git commit -m "redesign: update Dashboard + Medications UI"

# Push berkala
git push origin feat/ui-redesign-custom

# Merge ke dev setelah selesai & tested
git checkout dev
git merge feat/ui-redesign-custom
```

---

## 9. Tools & Resources

### **Design Tools:**
- **Figma:** Design mockup & SVG export
- **Tailwind CSS IntelliSense:** VSCode extension
- **React Developer Tools:** Browser extension untuk debug

### **Useful Libraries:**
- **Lucide React:** Icon library (already installed)
- **Recharts:** Chart library (already installed)
- **Framer Motion:** Animations (optional, perlu install)
- **React Spring:** Physics-based animations (optional)

### **Documentation:**
- Tailwind CSS: https://tailwindcss.com/docs
- Recharts: https://recharts.org/en-US
- React Router: https://reactrouter.com
- Lucide Icons: https://lucide.dev

---

## 10. Troubleshooting

### **Problem: Styling tidak apply**
```bash
# Solution: Restart dev server
npm run dev
```

### **Problem: SVG tidak muncul**
```bash
# Solution: Check import path & file location
# Make sure SVG file di folder /public atau /assets
```

### **Problem: Tailwind classes tidak work**
```bash
# Solution: Check tailwind.config.js content paths
content: ['./index.html', './src/**/*.{js,jsx}']
```

### **Problem: Component break setelah redesign**
```bash
# Solution: Check console errors
# Pastikan props yang diterima masih sama
# Pastikan data structure tidak berubah
```

---

## 11. Contact & Support

**Developer:** Aqmar (Frontend Lead)  
**Branch:** `feat/ui-redesign-custom`  
**Current Design:** HealthsPharma Style (Teal/Green)  
**Target Design:** Custom SVG-based Design

**Questions?**
- Check existing code di `client/src/`
- Lihat component examples di file ini
- Test di local dulu sebelum push

---

**Good luck with the redesign! 🚀**

**Remember:**
1. Backup dulu sebelum ubah
2. Test setiap perubahan
3. Commit berkala
4. Keep data logic intact
5. Focus on UI/styling only

**Happy coding! 💪**
