# Setup Guide - Password Auditing Lab

Complete step-by-step setup instructions for the Password Auditing Lab application.

## Prerequisites

### System Requirements
- Windows, macOS, or Linux
- Node.js 16.x or higher
- npm 8.x or higher (comes with Node.js)
- 500MB free disk space
- Modern web browser

### Check Your Installation
```bash
node --version    # Should show v16+
npm --version     # Should show 8+
```

If not installed, download from [nodejs.org](https://nodejs.org)

## Step 1: Clone/Download Project

```bash
# Navigate to your projects directory
cd "Personal WORKS/projects"

# The project is already created at:
# password-auditing-lab/
```

## Step 2: Backend Setup

### Install Dependencies
```bash
cd password-auditing-lab/backend
npm install
```

This installs all required packages:
- express (web server)
- bcrypt (password hashing)
- cors (cross-origin requests)
- multer (file uploads)
- helmet (security headers)
- express-rate-limit (rate limiting)
- pdfkit (PDF generation)
- and more...

### Configure Environment
```bash
# Check/edit .env file
# Default values are already set:
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Verify Installation
```bash
# Check if server starts
npm start

# You should see:
# 🔐 Password Auditing Lab Server running on port 5000
# Environment: development
```

Press `Ctrl+C` to stop.

## Step 3: Frontend Setup

### Install Dependencies
```bash
cd frontend
npm install
```

This installs React and UI libraries:
- react (UI library)
- tailwindcss (styling)
- recharts (charts)
- axios (HTTP client)
- react-icons (icons)
- and more...

### Configure API URL (Optional)
The frontend is preconfigured to use `http://localhost:5000`

If needed, create `.env` file in frontend directory:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Verify Installation
```bash
# Check if frontend builds
npm run build

# You should see build output without errors
```

## Step 4: Run the Application

### Terminal 1: Start Backend Server
```bash
cd password-auditing-lab/backend
npm start
```

Expected output:
```
🔐 Password Auditing Lab Server running on port 5000
Environment: development
⚠️  DISCLAIMER: This is an EDUCATIONAL application...
```

### Terminal 2: Start Frontend Server
```bash
cd password-auditing-lab/frontend
npm start
```

Expected output:
```
Compiling...
Compiled successfully!

You can now view password-auditing-lab-frontend in the browser.
  Local: http://localhost:3000
```

### Open in Browser
Navigate to: **http://localhost:3000**

You should see the login page with the authorization disclaimer.

## Step 5: Test the Application

### Create Test Hash
```bash
# Using node to generate bcrypt hash
node -e "const bcrypt = require('bcrypt'); const hash = bcrypt.hashSync('password123', 10); console.log(hash);"
```

### Test Audit
1. Accept the disclaimer
2. Paste the generated hash
3. Enter test passwords (one per line):
   ```
   password123
   admin
   letmein
   test123
   ```
4. Click "Start Audit"
5. Monitor progress
6. View results in dashboard

## Troubleshooting

### Issue: Port 5000 Already in Use
```bash
# Find process using port 5000
# Windows:
netstat -ano | findstr :5000
# Kill process (replace PID):
taskkill /PID <PID> /F

# macOS/Linux:
lsof -ti:5000 | xargs kill -9
```

### Issue: npm install Fails
```bash
# Clear npm cache
npm cache clean --force

# Try installing again
npm install

# Or use yarn
yarn install
```

### Issue: React App Won't Compile
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm start
```

### Issue: Backend Won't Start
```bash
# Ensure you're in backend directory
cd password-auditing-lab/backend

# Check for missing dependencies
npm ls

# Reinstall if needed
rm -rf node_modules package-lock.json
npm install
npm start
```

### Issue: CORS Errors
Ensure both servers are running:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

Restart both if needed.

## Development Mode

### With Auto-Reload

#### Backend (using nodemon)
```bash
cd backend
npm run dev
# Server restarts on file changes
```

#### Frontend (built-in)
```bash
cd frontend
npm start
# App hot-reloads on changes
```

## Production Build

### Build Frontend
```bash
cd frontend
npm run build
# Creates optimized build in frontend/build/
```

### Deploy Backend
```bash
cd backend

# Set environment
set NODE_ENV=production

# Start server
npm start
```

## API Testing

### Using Curl
```bash
# Health check
curl http://localhost:5000/api/health

# Start audit
curl -X POST http://localhost:5000/api/audit/simulate \
  -H "Content-Type: application/json" \
  -d '{
    "passwordWordlist": ["password123", "admin"],
    "usernames": ["admin"],
    "targetHash": "$2b$10$...",
    "hashType": "bcrypt"
  }'
```

### Using Postman
1. Import API endpoints
2. Test each endpoint
3. Save as collection

## Sample Data Generation

### Generate Password Wordlist
```bash
node -e "
const words = ['password', 'admin', 'letmein', 'sunshine', 'princess'];
const nums = ['123', '456', '789'];
const special = ['!', '@', '#'];
const wordlist = [];
for (let w of words) {
  for (let n of nums) {
    wordlist.push(w + n);
  }
}
console.log(wordlist.join('\\n'));
" > test-data/generated-wordlist.txt
```

### Generate Multiple Hashes
```bash
node -e "
const bcrypt = require('bcrypt');
const passwords = ['test123', 'secure456', 'complex789'];
passwords.forEach(pwd => {
  const hash = bcrypt.hashSync(pwd, 10);
  console.log(\`Password: \${pwd}\`);
  console.log(\`Hash: \${hash}\`);
  console.log('');
});
"
```

## Database Setup (Optional)

This version uses in-memory storage. For persistence:

### Add MongoDB
```bash
npm install mongoose
```

Create models and update controllers for database storage.

## Security Setup

### Environment Variables (Production)
Create `.env.production`:
```
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://yourdomain.com
BCRYPT_ROUNDS=12
RATE_LIMIT_MAX_REQUESTS=50
```

### Enable HTTPS (Production)
```javascript
// server.js
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('path/to/key.pem'),
  cert: fs.readFileSync('path/to/cert.pem')
};

https.createServer(options, app).listen(PORT);
```

## Docker Setup (Optional)

### Dockerfile (Backend)
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Build & Run
```bash
docker build -t password-audit-backend .
docker run -p 5000:5000 password-audit-backend
```

## Performance Optimization

### Frontend
```bash
# Enable compression
npm install compression

# Update server.js
const compression = require('compression');
app.use(compression());
```

### Caching
```javascript
// server.js
app.use((req, res, next) => {
  res.setHeader('Cache-Control', 'public, max-age=3600');
  next();
});
```

## Monitoring

### Backend Logs
Check server.js console for:
- Request logs
- Audit progress
- Error messages

### Frontend Logs
Open browser DevTools (F12):
- Console for errors
- Network tab for API calls
- Performance tab for optimization

## Next Steps

1. **Customize Styling**
   - Edit `frontend/src/App.css`
   - Modify Tailwind colors
   - Add custom fonts

2. **Add Features**
   - Additional hash algorithms
   - Database integration
   - User authentication
   - Report scheduling

3. **Improve Security**
   - Add rate limiting
   - Implement CSRF protection
   - Add audit logging
   - Use HTTPS in production

4. **Deploy**
   - Choose hosting (Heroku, AWS, DigitalOcean)
   - Set up CI/CD pipeline
   - Configure domains
   - Enable monitoring

## Support

For issues:
1. Check browser console (F12)
2. Check server logs
3. Verify ports are free
4. Reinstall dependencies
5. Clear cache and restart

---

**Remember:** This is an educational tool. Use responsibly and legally! 🔐
