# 📚 COMPREHENSIVE DOCUMENTATION

## Table of Contents

1. [Installation](#installation)
2. [Usage](#usage)
3. [API Reference](#api-reference)
4. [Architecture](#architecture)
5. [Security](#security)
6. [Troubleshooting](#troubleshooting)
7. [Educational Resources](#educational-resources)

---

## Installation

### System Requirements
- Node.js 16+ ([Download](https://nodejs.org))
- Modern web browser
- 500MB free disk space

### Automated Setup

#### Windows
```bash
.\start.bat
```

#### macOS/Linux
```bash
chmod +x start.sh
./start.sh
```

### Manual Setup

#### Backend
```bash
cd backend
npm install
npm start
# Server runs on http://localhost:5000
```

#### Frontend
```bash
cd frontend
npm install
npm start
# App runs on http://localhost:3000
```

---

## Usage

### Authorization Gate
1. Read all warnings and legal notices
2. Understand the implications
3. Accept the disclaimer checkbox
4. Click "I ACCEPT"

### Audit Simulator
1. **Prepare Hash**
   - Generate or obtain bcrypt hash
   - Paste into "Target Password Hash" field

2. **Upload Wordlist**
   - Enter passwords one per line
   - Can paste from file contents

3. **Configure Options**
   - Select hash type (bcrypt recommended)
   - Toggle multiple usernames if needed
   - Comma-separate usernames

4. **Start Audit**
   - Click "Start Audit" button
   - Monitor real-time progress
   - Stop anytime if needed

5. **View Results**
   - Dashboard shows comprehensive analytics
   - Multiple chart visualizations
   - Detailed statistics

6. **Download Report**
   - Export PDF, HTML, or JSON
   - Includes findings and recommendations
   - Legal disclaimers included

### File Audit (Sandbox Mode)
1. Upload encrypted test file
2. Upload password wordlist (JSON array)
3. Set timeout (default 5 minutes)
4. Monitor audit progress
5. View results

---

## API Reference

### Audit Endpoints

#### POST /api/audit/simulate
Start password audit simulation

**Request Body:**
```json
{
  "passwordWordlist": ["password123", "admin"],
  "usernames": ["admin", "root"],
  "targetHash": "$2b$10$...",
  "hashType": "bcrypt",
  "simulateMultipleUsers": true,
  "delayPerAttempt": 50
}
```

**Response:**
```json
{
  "sessionId": "uuid",
  "message": "Audit simulation started",
  "estimatedDuration": "5.2s"
}
```

#### GET /api/audit/status/:sessionId
Get real-time audit status

**Response:**
```json
{
  "sessionId": "uuid",
  "isRunning": true,
  "progress": {
    "totalAttempts": 45,
    "successfulGuesses": 0,
    "failedAttempts": 45,
    "elapsedSeconds": "2.34"
  }
}
```

#### GET /api/audit/results/:sessionId
Get final audit results

**Response:**
```json
{
  "sessionId": "uuid",
  "configuration": {...},
  "duration": "5.23s",
  "results": {
    "cracked": true,
    "foundPassword": "password123",
    "crackTime": 5.23,
    "totalAttempts": 156,
    "usernameStats": {...}
  }
}
```

#### POST /api/audit/stop/:sessionId
Stop audit prematurely

---

## Architecture

### Frontend Structure

```
src/
├── components/
│   ├── AuthorizationGate.js      # Disclaimer & authorization
│   ├── LoginAuditSimulator.js    # Audit interface
│   ├── Dashboard.js              # Results & analytics
│   └── ReportGenerator.js        # Report downloads
├── hooks/
│   └── useAuditSession.js        # Session state management
├── utils/
│   ├── api.js                    # API client
│   └── helpers.js                # Utility functions
├── App.js                        # Main component
└── index.js                      # Entry point
```

### Backend Structure

```
backend/
├── controllers/
│   ├── auditController.js        # Audit logic
│   ├── fileController.js         # File upload handling
│   └── reportController.js       # Report generation
├── middleware/
│   └── validation.js             # Input validation
├── routes/
│   ├── auditRoutes.js            # Audit endpoints
│   ├── fileRoutes.js             # File endpoints
│   └── reportRoutes.js           # Report endpoints
├── utils/
│   └── passwordUtils.js          # Password & session utilities
├── server.js                     # Express server
└── package.json
```

### Data Flow

```
User Input
    ↓
React Frontend
    ↓
Axios API Call
    ↓
Express Server
    ↓
Controllers (Business Logic)
    ↓
Password Utils (Cryptography)
    ↓
Response JSON
    ↓
Dashboard Charts
    ↓
Report Generation
```

---

## Security

### Implemented Security Measures

✓ **Input Validation**
- Joi schema validation
- File type filtering
- Size limits (50MB max)

✓ **Rate Limiting**
- 100 requests/15 min (general)
- 10 requests/min (audit)
- IP-based throttling

✓ **Password Security**
- Bcrypt hashing (recommended)
- 10 salt rounds
- Secure comparison

✓ **Error Handling**
- Generic error messages (production)
- CORS protection
- Security headers (Helmet)

✓ **Data Protection**
- No storage of sensitive data
- Session timeout (1 hour)
- Memory-based storage

### What We Don't Do

✗ No real password cracking
✗ No network attacks
✗ No system compromise
✗ No data exfiltration
✗ No backdoors or exploits

### Best Practices

**Password Strength**
- Minimum 12 characters
- Mix uppercase, lowercase, numbers, special chars
- No dictionary words or patterns
- No personal information
- Unique per service
- Regular changes

**Account Security**
- Enable multi-factor authentication (MFA)
- Use password managers
- Monitor for breaches
- Update credentials regularly
- Lock inactive accounts

**System Security**
- Keep software updated
- Use firewalls and antivirus
- Monitor access logs
- Regular security audits
- Encrypt sensitive data

---

## Troubleshooting

### Issue: "Cannot find module 'express'"
**Solution:**
```bash
cd backend
npm install
```

### Issue: Port 5000 already in use
**Solution (Windows):**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Solution (Mac/Linux):**
```bash
lsof -ti:5000 | xargs kill -9
```

### Issue: CORS errors in console
**Solution:**
- Ensure backend runs on port 5000
- Ensure frontend runs on port 3000
- Restart both servers

### Issue: Audit won't start
**Solution:**
- Check all fields are filled
- Paste valid bcrypt hash
- Ensure wordlist has passwords

### Issue: Charts not displaying
**Solution:**
- Check browser console for errors
- Clear browser cache
- Refresh page
- Update React/Recharts

### Issue: Slow performance
**Solution:**
- Reduce wordlist size
- Increase delay between attempts
- Close other applications
- Check system resources

### Performance Tips

**Frontend**
- Use development build for testing
- Production build for deployment
- Enable gzip compression
- Cache static assets

**Backend**
- Adjust bcrypt rounds (10 recommended)
- Increase rate limit for testing
- Use load balancer for production
- Monitor memory usage

---

## Educational Resources

### Online Courses
- [TryHackMe](https://tryhackme.com/) - Interactive labs
- [HackTheBox](https://www.hackthebox.eu/) - Real penetration testing
- [Coursera](https://www.coursera.org/) - Security specialization
- [edX](https://www.edx.org/) - Cybersecurity programs
- [Udacity](https://www.udacity.com/) - Nanodegrees

### Certifications
- **CompTIA Security+** - Foundational
- **CEH** - Certified Ethical Hacker
- **OSCP** - Offensive Security
- **GIAC** - Various specializations

### Books
- "The Web Application Hacker's Handbook"
- "Penetration Testing"
- "The Art of Intrusion"
- "Security Engineering"

### OWASP Resources
- [OWASP Top 10](https://owasp.org/Top10/)
- [Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)

### Tools (for learning)
- Burp Suite Community
- OWASP ZAP
- Metasploit Framework
- John the Ripper
- Hashcat

---

## Legal & Ethics

### Legal Compliance
✓ Only test authorized systems
✓ Obtain written permission
✓ Comply with all laws
✓ Respect privacy rights
✓ Document your testing
✓ Report findings responsibly

### Ethical Guidelines
✓ Use skills for good
✓ Help improve security
✓ Respect user privacy
✓ Disclose vulnerabilities properly
✓ Follow responsible disclosure
✓ Never harm systems or data

### What's Illegal
✗ Unauthorized access (CFAA)
✗ Password testing without permission
✗ Data theft or manipulation
✗ Denial of service attacks
✗ Malware creation/distribution
✗ Social engineering without consent

---

## Support & Community

### Getting Help
1. Check documentation first
2. Review existing issues
3. Search Stack Overflow
4. Ask in relevant forums
5. Contact maintainers

### Contributing
1. Fork the repository
2. Create feature branch
3. Make improvements
4. Add documentation
5. Submit pull request

### Reporting Issues
- Provide detailed description
- Include error messages
- Describe steps to reproduce
- Show system information
- Attach screenshots if helpful

---

## License

This project is licensed under the MIT License. See LICENSE file for details.

---

**Remember:** With great power comes great responsibility. Use this tool ethically and legally. 🔐

For more information, visit the project repository or contact the development team.
