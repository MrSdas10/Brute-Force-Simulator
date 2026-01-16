# 🚀 QUICK START GUIDE

## 5-Minute Setup

### Prerequisites
- Node.js installed ([download](https://nodejs.org))

### Start Backend (Terminal 1)
```bash
cd password-auditing-lab/backend
npm install
npm start
```

Expected output:
```
🔐 Password Auditing Lab Server running on port 5000
```

### Start Frontend (Terminal 2)
```bash
cd password-auditing-lab/frontend
npm install
npm start
```

Expected output:
```
Compiled successfully!
Local: http://localhost:3000
```

### Open Application
Go to: **http://localhost:3000**

---

## First Test Run

### 1. Accept Disclaimer
- Read warnings carefully
- ✓ Check "I acknowledge..."
- Click "I ACCEPT - Enter Lab"

### 2. Prepare Test Data

Open sample-hash.txt:
```
$2b$10$XQpKIy8ht4kNfXxWW5pAXOSYXqjV4FGk8Bc8Rq1V5HZqHq4CtBdLu
```

This hash = password "password123"

### 3. Run Audit

1. **Paste Hash**
   - Copy hash from sample-hash.txt
   - Paste into "Target Password Hash"

2. **Add Wordlist**
   ```
   password123
   admin
   letmein
   test123
   ```

3. **Click "Start Audit"**
   - Watch real-time progress
   - Should find "password123"

4. **View Results**
   - Dashboard shows analytics
   - Charts display attack timeline
   - Success metrics visible

5. **Download Report**
   - PDF, HTML, or JSON
   - Includes all findings

---

## Troubleshooting

**Port 5000 in use?**
```bash
# Windows: Kill process using port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux: 
lsof -ti:5000 | xargs kill -9
```

**npm install fails?**
```bash
npm cache clean --force
npm install
```

**App won't load?**
- Ensure BOTH terminals show "running"
- Check browser console (F12)
- Clear browser cache

---

## Key Files

- **backend/server.js** - Main server
- **frontend/src/App.js** - Main React app
- **test-data/sample-passwords.txt** - Test wordlist
- **test-data/sample-hash.txt** - Test hash

---

## Next Steps

1. Create your own test passwords and hashes
2. Upload encrypted test files
3. Generate comprehensive reports
4. Customize styling and features

---

⚠️ **Remember:** Educational use only! Follow all laws.

For full documentation, see README.md and SETUP.md
