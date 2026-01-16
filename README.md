# ⚔️ Brute Force Simulator

**Educational password attack simulator for learning cybersecurity concepts.**

## ⚠️ Legal Notice
**Educational use only.** Unauthorized password testing is illegal. Only test systems you own or have explicit written permission to test.

## Features
✅ 50 realistic mock users with hidden passwords  
✅ 500-password wordlist generator (50 actual + 450 random)  
✅ Multi-user simultaneous brute force attack  
✅ Real-time dashboard with interactive charts  
✅ Download reports (HTML, CSV, Text)  
✅ Dark cybersecurity theme  

## Quick Start

```bash
pip install -r requirements.txt
streamlit run app.py
```

Opens at: `http://localhost:8501`

## Usage
1. Accept legal terms
2. Load 50 users
3. Generate 500-word wordlist
4. Select target users
5. Click START ATTACK
6. View results & download report

## Tech Stack
- **Framework:** Streamlit
- **Data:** Pandas
- **Charts:** Plotly
- **Language:** Python 3.8+

## Project Files
- `app.py` - Main application (797 lines)
- `requirements.txt` - Python dependencies
- `README.md` - This file

## Deploy to Streamlit Cloud
1. Push to GitHub
2. Go to [share.streamlit.io](https://share.streamlit.io)
3. Select repo → Deploy

## GitHub
📦 Repository: [github.com/MrSdas10/Brute-Force-Simulator](https://github.com/MrSdas10/Brute-Force-Simulator)
│   │   │   ├── LoginAuditSimulator.js
│   │   │   ├── Dashboard.js
│   │   │   └── ReportGenerator.js
│   │   ├── hooks/
│   │   │   └── useAuditSession.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── helpers.js
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   └── package.json
├── test-data/
│   ├── sample-passwords.txt
│   ├── sample-hash.txt
│   └── README.md
├── README.md
└── SETUP.md
```

## Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment
# Edit .env file with your settings

# Start development server
npm run dev

# Or production
npm start
```

**Backend runs on:** `http://localhost:5000`

### Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure API URL (optional)
# Default: http://localhost:5000

# Start development server
npm start
```

**Frontend runs on:** `http://localhost:3000`

## Usage Guide

### Step 1: Authorization
1. Read and understand all legal warnings
2. Confirm you have authorization to test systems
3. Accept the disclaimer checkbox
4. Click "I ACCEPT - Enter Lab"

### Step 2: Configure Audit

1. **Target Hash**
   - Paste the bcrypt hash you want to crack
   - Generate test hashes using bcrypt tools

2. **Password Wordlist**
   - Enter passwords one per line
   - Can use common wordlists
   - Max 10,000 passwords

3. **Hash Type**
   - Select bcrypt (recommended)
   - Or legacy MD5 (for educational comparison)

4. **Username Options**
   - Single: Default "admin"
   - Multiple: Comma-separated list

### Step 3: Run Audit
- Click "Start Audit"
- Monitor real-time progress
- View live statistics
- Stop at any time

### Step 4: Analyze Results
- Dashboard shows comprehensive analytics
- Multiple visualization charts
- Detailed statistics and findings

### Step 5: Download Report
- Generate PDF for formal documentation
- Export HTML for sharing
- Download JSON for analysis

## API Endpoints

### Audit APIs
```
POST   /api/audit/simulate              - Start password audit
GET    /api/audit/status/:sessionId     - Get real-time status
POST   /api/audit/stop/:sessionId       - Stop audit
GET    /api/audit/results/:sessionId    - Get final results
```

### File APIs
```
POST   /api/file/upload-and-audit       - Upload file and audit
POST   /api/file/verify-password        - Verify single password
GET    /api/file/audit-status/:auditId  - Get file audit status
```

### Report APIs
```
POST   /api/report/generate-pdf         - Generate PDF report
POST   /api/report/generate-html        - Generate HTML report
POST   /api/report/generate-json        - Generate JSON report
```

## Sample Test Data

### Test Passwords
Located in `test-data/sample-passwords.txt`:
```
password123
admin@2024
cybersecurity
letmein
trustno1
sunshine
princess
123456789
```

### Test Hash
Bcrypt hash for "password123":
```
$2b$10$XQpKIy8ht4kNfXxWW5pAXOSYXqjV4FGk8Bc8Rq1V5HZqHq4CtBdLu
```

Generate your own:
```bash
# Using bcrypt CLI
npm install -g bcrypt-cli
bcrypt "yourpassword"
```

## Security Considerations

### What This App Does
✓ Operates on mock data only
✓ Hash comparison for education
✓ File handling in sandbox mode
✓ Rate limiting on requests
✓ Input validation and sanitization
✓ Secure password hashing (bcrypt)

### What This App Doesn't Do
✗ Access real passwords
✗ Attack live systems
✗ Store sensitive data
✗ Bypass actual authentication
✗ Perform real network attacks
✗ Store user information

### Best Practices
- Use strong, unique passwords (12+ characters)
- Include uppercase, lowercase, numbers, special chars
- Avoid dictionary words and patterns
- Implement account lockout mechanisms
- Use proper password hashing (bcrypt, Argon2)
- Enable multi-factor authentication (MFA)
- Regular security audits

## Legal Notice

This software is provided for educational purposes only. Users are responsible for their own actions. The creators assume no liability for misuse or damage caused by this application.

**Using this tool against systems without authorization is illegal and may result in:**
- Criminal prosecution
- Civil lawsuits
- Imprisonment
- Significant fines
- Permanent criminal record

## Educational Resources

### Articles
- [OWASP Password Security](https://owasp.org/www-community/attacks/Password_attacks)
- [Password Hashing Best Practices](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Bcrypt Overview](https://en.wikipedia.org/wiki/Bcrypt)

### Certifications
- CompTIA Security+
- CEH (Certified Ethical Hacker)
- OSCP (Offensive Security Certified Professional)
- GIAC Certified Ethical Hacker

### Online Courses
- TryHackMe
- HackTheBox
- Coursera Security Specialization
- edX Cybersecurity MicroMasters

## Contributing

To improve this educational tool:

1. Fork the repository
2. Create a feature branch
3. Add improvements with clear comments
4. Submit a pull request
5. Include documentation updates

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or improvements:
1. Check documentation first
2. Review existing issues
3. Create detailed bug reports
4. Provide reproduction steps

---

**Remember:** With great power comes great responsibility. Use this tool ethically and legally. 🔐

```
Educational use only | Authorized testing only | Follow all laws
```
