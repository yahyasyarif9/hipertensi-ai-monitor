# 🔒 Security Policy - Hipertensi AI Monitor

## Supported Versions

Versi yang saat ini mendapat security updates:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

---

## 🛡️ Security Features

### Authentication & Authorization
- ✅ JWT-based authentication with 7-day token expiration
- ✅ Password hashing using bcrypt (10 salt rounds)
- ✅ Protected routes with middleware authentication
- ✅ Token validation on every protected endpoint
- ✅ User session management

### Data Protection
- ✅ HTTPS enforcement in production
- ✅ CORS configuration with origin whitelist
- ✅ Input validation on all API endpoints
- ✅ SQL injection prevention via Prisma ORM
- ✅ XSS protection (React auto-escapes by default)
- ✅ Environment variables for sensitive data
- ✅ `.gitignore` configured to exclude `.env` files

### API Security
- ✅ Rate limiting on API endpoints
- ✅ Request size limits
- ✅ Error messages don't expose system details
- ✅ Secure headers (Helmet.js ready for integration)
- ✅ API key protection (Gemini API)

### Database Security
- ✅ Parameterized queries via Prisma
- ✅ Connection pooling
- ✅ Encrypted connections to database
- ✅ Regular automated backups (Supabase)
- ✅ Principle of least privilege for database users

---

## 🚨 Reporting a Vulnerability

**Please DO NOT create a public GitHub issue for security vulnerabilities.**

### How to Report

1. **Email**: Send details to **kelompok9@gmail.com** with subject "SECURITY"
2. **Include**:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)
   - Your name/handle for acknowledgment

### What to Expect

- **Response Time**: Within 48 hours
- **Initial Assessment**: Within 7 days
- **Fix Timeline**: Critical issues within 30 days, others within 90 days
- **Disclosure**: Coordinated disclosure after fix is released

### Responsible Disclosure

We kindly ask you to:
- ✅ Allow reasonable time for us to fix before public disclosure
- ✅ Make a good faith effort to avoid privacy violations
- ✅ Not exploit the vulnerability beyond proof-of-concept
- ✅ Not perform attacks that degrade service

---

## 🏆 Security Hall of Fame

Security researchers who responsibly disclose vulnerabilities will be:
- Listed here (with permission)
- Acknowledged in release notes
- Invited to contribute to future security improvements

**Current Contributors:**
- *None yet - be the first!*

---

## 🔐 Security Best Practices for Users

### For End Users

#### Strong Passwords
- ✅ Minimum 8 characters
- ✅ Mix of uppercase, lowercase, numbers, symbols
- ✅ Avoid common words or personal info
- ✅ Use password manager (e.g., 1Password, Bitwarden)

#### Account Security
- ✅ Don't share passwords
- ✅ Logout after use on shared devices
- ✅ Change password if suspicious activity
- ✅ Report any security concerns immediately

#### Data Privacy
- ✅ Only enter real health data in trusted environments
- ✅ Don't access account on public WiFi without VPN
- ✅ Be cautious of phishing emails
- ✅ Verify URL before entering credentials

### For Developers

#### Environment Setup
```bash
# Never commit .env files
echo ".env" >> .gitignore
echo "*.env" >> .gitignore
echo ".env.*" >> .gitignore

# Use strong secrets
# Generate secure JWT secret:
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

#### Code Review Checklist
- [ ] No hardcoded credentials
- [ ] All inputs validated
- [ ] SQL injection prevented
- [ ] XSS vulnerabilities checked
- [ ] CSRF protection implemented
- [ ] Authentication on protected routes
- [ ] Error messages don't leak info
- [ ] Dependencies updated regularly

#### Dependency Management
```bash
# Check for vulnerabilities
npm audit

# Fix automatically (if possible)
npm audit fix

# Check for outdated packages
npm outdated

# Update dependencies
npm update
```

---

## 🔍 Common Security Vulnerabilities & Mitigations

### 1. SQL Injection
**Risk**: Attacker injects malicious SQL queries

**Mitigation**:
```javascript
// ❌ NEVER do this
const query = `SELECT * FROM users WHERE email = '${email}'`;

// ✅ ALWAYS use Prisma (auto-escapes)
const user = await prisma.user.findUnique({
  where: { email }
});
```

### 2. XSS (Cross-Site Scripting)
**Risk**: Attacker injects malicious scripts

**Mitigation**:
```javascript
// ✅ React auto-escapes by default
<div>{userInput}</div>

// ⚠️ Be careful with dangerouslySetInnerHTML
// Only use with sanitized HTML
import DOMPurify from 'dompurify';
<div dangerouslySetInnerHTML={{ 
  __html: DOMPurify.sanitize(htmlContent) 
}} />
```

### 3. Authentication Bypass
**Risk**: Unauthorized access to protected resources

**Mitigation**:
```javascript
// ✅ Always use authentication middleware
router.get('/dashboard', authenticate, (req, res) => {
  // Only accessible with valid token
});

// ✅ Validate token on every request
function authenticate(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ error: 'No token provided' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}
```

### 4. CSRF (Cross-Site Request Forgery)
**Risk**: Attacker tricks user into unwanted actions

**Mitigation**:
```javascript
// ✅ Use CSRF tokens for state-changing operations
import csrf from 'csurf';

const csrfProtection = csrf({ cookie: true });
app.use(csrfProtection);

// Frontend sends CSRF token in requests
axios.post('/api/users', data, {
  headers: { 'CSRF-Token': csrfToken }
});
```

### 5. Sensitive Data Exposure
**Risk**: Credentials or secrets leaked

**Mitigation**:
```javascript
// ❌ NEVER expose secrets
const user = await getUser();
res.json({ user }); // Might include password hash!

// ✅ ALWAYS exclude sensitive fields
const user = await prisma.user.findUnique({
  where: { id },
  select: {
    id: true,
    name: true,
    email: true,
    // Exclude: password, createdAt, etc.
  }
});
```

### 6. API Rate Limiting
**Risk**: Brute force attacks, DoS

**Mitigation**:
```javascript
// ✅ Implement rate limiting
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Max 100 requests per windowMs
  message: 'Too many requests from this IP'
});

app.use('/api/', limiter);
```

---

## 🛠️ Security Tools & Resources

### Automated Security Scanning

#### npm audit
```bash
# Run security audit
npm audit

# View detailed report
npm audit --json

# Fix vulnerabilities automatically
npm audit fix

# Force fix (may cause breaking changes)
npm audit fix --force
```

#### Snyk
```bash
# Install Snyk CLI
npm install -g snyk

# Test for vulnerabilities
snyk test

# Monitor project continuously
snyk monitor
```

#### OWASP Dependency-Check
```bash
# Check for known vulnerabilities in dependencies
dependency-check --project "Hipertensi AI Monitor" --scan .
```

### Manual Security Testing

#### Checklist
- [ ] Test authentication bypass attempts
- [ ] Try SQL injection on all inputs
- [ ] Test XSS with `<script>alert('XSS')</script>`
- [ ] Check CORS configuration
- [ ] Verify HTTPS enforcement
- [ ] Test rate limiting
- [ ] Check error messages for info leakage
- [ ] Verify JWT token expiration
- [ ] Test password reset flow
- [ ] Check for exposed sensitive files (`.env`, `.git`)

---

## 📚 Security Resources

### Learning
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Web Security Academy](https://portswigger.net/web-security)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [React Security Best Practices](https://reactjs.org/docs/dom-elements.html#dangerouslysetinnerhtml)

### Tools
- [Snyk](https://snyk.io/) - Dependency vulnerability scanner
- [Burp Suite](https://portswigger.net/burp) - Web security testing
- [OWASP ZAP](https://www.zaproxy.org/) - Security testing tool
- [Helmet.js](https://helmetjs.github.io/) - Secure HTTP headers

### Communities
- [OWASP Community](https://owasp.org/community/)
- [Node.js Security WG](https://github.com/nodejs/security-wg)
- [r/netsec](https://reddit.com/r/netsec)

---

## 📅 Security Maintenance Schedule

### Weekly
- [ ] Review security logs
- [ ] Check for new vulnerabilities in dependencies
- [ ] Monitor unusual API usage patterns

### Monthly
- [ ] Run full security audit (`npm audit`)
- [ ] Update all dependencies
- [ ] Review and rotate API keys if needed
- [ ] Test backup/restore procedures

### Quarterly
- [ ] Comprehensive penetration testing
- [ ] Security training for team
- [ ] Review and update security policies
- [ ] Audit user permissions

### Annually
- [ ] Third-party security audit
- [ ] Disaster recovery drill
- [ ] Security compliance review
- [ ] Update security documentation

---

## ⚖️ Compliance

### GDPR (if applicable)
- ✅ User consent for data collection
- ✅ Right to data access
- ✅ Right to data deletion
- ✅ Data encryption in transit and at rest
- ✅ Breach notification procedures

### HIPAA (if handling PHI)
- ⚠️ **Note**: Current version is NOT HIPAA compliant
- For healthcare production use, additional security measures required:
  - Signed Business Associate Agreement (BAA)
  - Audit logging
  - Data encryption at rest
  - Access controls and monitoring
  - Disaster recovery plan

---

## 🆘 Incident Response Plan

### In Case of Security Breach

#### 1. Immediate Response (0-1 hour)
- [ ] Identify and isolate affected systems
- [ ] Stop the attack if ongoing
- [ ] Preserve evidence (logs, screenshots)
- [ ] Notify security team

#### 2. Assessment (1-4 hours)
- [ ] Determine scope of breach
- [ ] Identify compromised data
- [ ] Assess impact on users
- [ ] Document timeline of events

#### 3. Containment (4-24 hours)
- [ ] Deploy security patches
- [ ] Reset compromised credentials
- [ ] Block malicious IPs
- [ ] Restore from clean backups if needed

#### 4. Recovery (1-7 days)
- [ ] Verify systems are secure
- [ ] Monitor for continued attacks
- [ ] Gradually restore services
- [ ] Update security measures

#### 5. Post-Incident (7-30 days)
- [ ] Conduct root cause analysis
- [ ] Notify affected users (if required by law)
- [ ] Update security policies
- [ ] Implement preventive measures
- [ ] Document lessons learned

### Contact Information
- **Security Lead**: kelompok9@gmail.com
- **Emergency**: [Phone number for critical issues]
- **Backup Contact**: [Alternative contact]

---

## 🔄 Security Updates

### Latest Security Patches

**v1.0.0 (2024-01-15)**
- Initial release with security best practices
- JWT authentication implemented
- Input validation on all endpoints
- CORS protection configured
- Rate limiting on API routes

### Subscribe to Updates
- Watch repository on GitHub for security announcements
- Join mailing list: kelompok9@gmail.com
- Follow release notes in CHANGELOG.md

---

## 📞 Contact

For security concerns:
- **Email**: kelompok9@gmail.com (subject: SECURITY)
- **Response Time**: Within 48 hours
- **Encryption**: PGP key available on request

For general inquiries:
- **Email**: kelompok9@gmail.com
- **GitHub**: [Issues page]

---

<div align="center">

**Security is everyone's responsibility. Report vulnerabilities responsibly.**

🔒 Stay Safe | 🛡️ Stay Secure | 🚀 Stay Updated

Made with ❤️ and 🔐 by Kelompok 9

</div>
