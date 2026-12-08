# 🤝 Panduan Kontribusi - Hipertensi AI Monitor

Terima kasih atas minat Anda untuk berkontribusi! Dokumen ini berisi panduan untuk berkontribusi pada proyek ini.

---

## 📋 Daftar Isi

1. [Code of Conduct](#code-of-conduct)
2. [Cara Berkontribusi](#cara-berkontribusi)
3. [Development Setup](#development-setup)
4. [Git Workflow](#git-workflow)
5. [Coding Standards](#coding-standards)
6. [Pull Request Process](#pull-request-process)
7. [Testing Guidelines](#testing-guidelines)

---

## 🤝 Code of Conduct

### Prinsip Kami:
- **Respect**: Hormati semua kontributor
- **Inclusivity**: Semua orang welcome untuk berkontribusi
- **Collaboration**: Bekerja sama dengan baik
- **Quality**: Prioritaskan kualitas code

### Perilaku yang Tidak Diterima:
- Harassment atau diskriminasi
- Trolling atau komentar ofensif
- Personal attacks
- Spam atau promotional content

---

## 💡 Cara Berkontribusi

### Jenis Kontribusi:

#### 1. 🐛 Report Bug
Jika menemukan bug:
1. Cek [GitHub Issues](link) apakah sudah ada yang report
2. Jika belum, buat issue baru dengan template:

```markdown
**Deskripsi Bug:**
Jelaskan bug secara detail

**Langkah Reproduksi:**
1. Pergi ke '...'
2. Klik pada '...'
3. Scroll ke '...'
4. Error muncul

**Expected Behavior:**
Apa yang seharusnya terjadi

**Screenshots:**
Jika ada, tambahkan screenshot

**Environment:**
- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 1.0.0]
```

#### 2. ✨ Suggest Feature
Untuk suggest feature baru:
1. Buat issue dengan label `enhancement`
2. Jelaskan:
   - Masalah yang ingin diselesaikan
   - Solusi yang diusulkan
   - Alternatif yang sudah dipertimbangkan
   - Mockup/wireframe (jika ada)

#### 3. 📝 Improve Documentation
- Typo fixes
- Tambahan contoh
- Klarifikasi instruksi yang membingungkan
- Translate ke bahasa lain

#### 4. 💻 Code Contribution
- Bug fixes
- New features
- Performance improvements
- Refactoring

---

## 🛠️ Development Setup

### Fork & Clone

```bash
# Fork repository di GitHub terlebih dahulu

# Clone fork Anda
git clone https://github.com/YOUR_USERNAME/hipertensi-ai-monitor.git
cd hipertensi-ai-monitor

# Add upstream remote
git remote add upstream https://github.com/ORIGINAL_OWNER/hipertensi-ai-monitor.git
```

### Install Dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### Environment Setup

Buat `.env` files:

**server/.env:**
```env
PORT=5000
DATABASE_URL="postgresql://user:pass@localhost:5432/hipertensi_dev"
GEMINI_API_KEY="your-api-key"
NODE_ENV="development"
```

**client/.env:**
```env
VITE_API_URL="http://localhost:5000/api"
```

### Run Development Server

```bash
# Terminal 1: Backend
cd server
npm run dev

# Terminal 2: Frontend
cd client
npm run dev
```

---

## 🌿 Git Workflow

### Branch Strategy

```
main (production)
  ↓
dev (development)
  ↓
feature/your-feature-name
```

### Naming Conventions

**Branch Names:**
- `feature/add-dark-mode` - Fitur baru
- `fix/login-error` - Bug fix
- `docs/update-readme` - Documentation
- `refactor/api-structure` - Refactoring
- `test/add-unit-tests` - Testing

**Commit Messages:**
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: Fitur baru
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Formatting, semicolons, etc
- `refactor`: Code restructuring
- `test`: Adding tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(auth): add password reset functionality

Implement email-based password reset with token expiration.
Includes frontend form and backend API endpoint.

Closes #123
```

```bash
fix(dashboard): resolve chart rendering issue on mobile

Fixed overflow bug causing chart to render incorrectly
on screens smaller than 768px.

Fixes #456
```

### Workflow Steps

1. **Sync dengan upstream:**
```bash
git checkout dev
git fetch upstream
git merge upstream/dev
```

2. **Buat feature branch:**
```bash
git checkout -b feature/your-feature-name
```

3. **Develop & commit:**
```bash
# Make changes
git add .
git commit -m "feat(scope): description"
```

4. **Keep branch updated:**
```bash
git fetch upstream
git rebase upstream/dev
```

5. **Push ke fork:**
```bash
git push origin feature/your-feature-name
```

6. **Create Pull Request** di GitHub

---

## 📏 Coding Standards

### JavaScript/React

#### File Structure
```javascript
// 1. Imports (grouped)
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// 3rd party imports
import axios from 'axios';

// Local imports
import { Button } from './components/ui';
import { formatDate } from './lib/utils';

// 2. Component
export default function MyComponent({ prop1, prop2 }) {
  // 3. Hooks
  const [state, setState] = useState(null);
  
  useEffect(() => {
    // Effect logic
  }, []);
  
  // 4. Event handlers
  const handleClick = () => {
    // Handler logic
  };
  
  // 5. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
}
```

#### Naming Conventions
```javascript
// Components: PascalCase
function UserProfile() {}

// Functions: camelCase
function getUserData() {}

// Constants: UPPER_SNAKE_CASE
const API_BASE_URL = 'https://api.example.com';

// Private functions: _camelCase (optional)
function _helperFunction() {}

// Boolean variables: is/has prefix
const isLoading = true;
const hasError = false;
```

#### Best Practices

**✅ DO:**
```javascript
// Descriptive names
const isAuthenticated = checkAuth();

// Early returns
if (!user) return null;

// Destructuring
const { name, email } = user;

// Template literals
const message = `Hello, ${name}!`;

// Optional chaining
const city = user?.address?.city;
```

**❌ DON'T:**
```javascript
// Single letter variables (except loops)
const u = getUser();

// Magic numbers
if (status === 1) {}

// Nested ternaries
const result = a ? (b ? c : d) : e;

// Inline styles (use Tailwind)
<div style={{ color: 'red' }}>Text</div>
```

### CSS/Tailwind

**✅ DO:**
```jsx
// Use Tailwind utilities
<button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
  Click Me
</button>

// Responsive classes
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
  {/* Content */}
</div>

// Extract repeated classes to components
function PrimaryButton({ children }) {
  return (
    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg">
      {children}
    </button>
  );
}
```

**❌ DON'T:**
```jsx
// Inline styles
<div style={{ padding: '1rem', backgroundColor: 'blue' }}>

// !important in custom CSS
.my-class {
  color: red !important;
}
```

### Backend (Node.js/Express)

#### File Structure
```javascript
// routes/userRoutes.js
import express from 'express';
import { getUsers, createUser } from '../controllers/userController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', authenticate, getUsers);
router.post('/', authenticate, createUser);

export default router;
```

#### Error Handling
```javascript
// Always use try-catch
router.post('/users', async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).json({ success: true, data: user });
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ 
      success: false, 
      error: { 
        code: 'USER_CREATE_ERROR',
        message: error.message 
      }
    });
  }
});
```

#### Input Validation
```javascript
// Validate all inputs
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  
  if (!email || !validateEmail(email)) {
    return res.status(400).json({ 
      success: false, 
      error: { message: 'Invalid email format' }
    });
  }
  
  if (!password || password.length < 8) {
    return res.status(400).json({ 
      success: false, 
      error: { message: 'Password must be at least 8 characters' }
    });
  }
  
  // Continue processing...
});
```

---

## 🔄 Pull Request Process

### Before Submitting PR

**Checklist:**
- [ ] Code follows style guidelines
- [ ] Self-review of code completed
- [ ] Comments added for complex logic
- [ ] Documentation updated (if needed)
- [ ] No console.log or debug code
- [ ] Tests added/updated (if applicable)
- [ ] All tests pass locally
- [ ] No new warnings or errors
- [ ] Branch is up-to-date with `dev`

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix (non-breaking change)
- [ ] New feature (non-breaking change)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Related Issue
Closes #(issue number)

## How Has This Been Tested?
Describe tests performed

## Screenshots (if applicable)
Add screenshots here

## Checklist
- [ ] My code follows the style guidelines
- [ ] I have performed a self-review
- [ ] I have commented my code where necessary
- [ ] I have updated the documentation
- [ ] My changes generate no new warnings
- [ ] I have added tests that prove my fix/feature works
- [ ] New and existing tests pass locally
```

### Review Process

1. **Automated Checks**: CI/CD akan run tests otomatis
2. **Code Review**: Minimal 1 approval dari maintainer
3. **Testing**: Reviewer akan test secara manual
4. **Merge**: Maintainer akan merge ke `dev`

### After PR Merged

```bash
# Update local dev branch
git checkout dev
git pull upstream dev

# Delete feature branch
git branch -d feature/your-feature-name
git push origin --delete feature/your-feature-name
```

---

## 🧪 Testing Guidelines

### Manual Testing

Sebelum submit PR, test:

1. **Happy Path**: Flow normal
2. **Edge Cases**: Input boundary values
3. **Error Handling**: Invalid inputs, network errors
4. **Responsive**: Mobile, tablet, desktop
5. **Browser Compatibility**: Chrome, Firefox, Safari, Edge

### Automated Testing (Future)

```javascript
// Example: Unit test
describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date)).toBe('15 Januari 2024');
  });
  
  it('should handle invalid date', () => {
    expect(formatDate(null)).toBe('');
  });
});

// Example: Component test
describe('Button', () => {
  it('should render with text', () => {
    render(<Button>Click Me</Button>);
    expect(screen.getByText('Click Me')).toBeInTheDocument();
  });
  
  it('should call onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

---

## 📚 Additional Resources

### Learning Resources
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [Prisma Docs](https://www.prisma.io/docs)

### Tools
- [VS Code](https://code.visualstudio.com) - Recommended IDE
- [Prettier](https://prettier.io) - Code formatter
- [ESLint](https://eslint.org) - Linter
- [Postman](https://www.postman.com) - API testing

---

## ❓ Questions?

Jika ada pertanyaan:
- 💬 Buka [GitHub Discussions](link)
- 📧 Email: kelompok9@gmail.com
- 🐛 Report bug di [Issues](link)

---

## 🎉 Recognition

Semua kontributor akan dicantumkan di:
- README.md Contributors section
- Release notes
- Project website (future)

**Thank you for contributing! 🙏**

---

<div align="center">
Made with ❤️ by the community
</div>
