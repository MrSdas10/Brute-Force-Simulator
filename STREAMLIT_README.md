# 🚀 Streamlit Version - Quick Start

## Installation

### 1. Install Dependencies
```bash
cd password-auditing-lab
pip install -r requirements.txt
```

### 2. Run the App
```bash
streamlit run app.py
```

The app will open automatically at **http://localhost:8501**

## Features

✅ **Single-file Python application** - No backend/frontend separation
✅ **Authorization gate** - Legal disclaimers mandatory
✅ **Audit simulator** - Real-time password testing
✅ **Dashboard** - Comprehensive analytics with charts
✅ **Report downloads** - PDF, HTML, JSON formats
✅ **Dark cybersecurity theme** - Professional styling
✅ **Real-time progress** - Live update bars and metrics

## Usage

1. **Accept Disclaimer**
   - Read and accept legal terms
   - Click "ACCEPT & ENTER"

2. **Configure Audit**
   - Paste bcrypt hash
   - Enter passwords (one per line)
   - Generate test hash if needed

3. **Run Audit**
   - Click "START AUDIT"
   - Watch real-time progress
   - View results

4. **Download Report**
   - Go to Dashboard
   - Download PDF, HTML, or JSON

## Generate Test Hash

Use the built-in "Test Hash Generator":
1. Enter password (e.g., "password123")
2. Click "Generate Hash"
3. Copy and use in audit

## Troubleshooting

**Streamlit not found:**
```bash
pip install streamlit
```

**Port 8501 in use:**
```bash
streamlit run app.py --server.port 8502
```

**Charts not showing:**
```bash
pip install plotly
```

## Comparison: React vs Streamlit

| Feature | React+Express | Streamlit |
|---------|---------------|-----------|
| Setup Time | 15 min | 2 min |
| Lines of Code | 2000+ | 400 |
| Performance | Excellent | Good |
| Frontend Skills | JS/React | Python only |
| Deployment | Complex | Simple |
| Real-time Updates | ✅ | ✅ |
| Charts | More control | Easy |
| Customization | High | Medium |

---

**For production**: Use React + Express
**For rapid prototyping**: Use Streamlit ⭐

Enjoy! 🔐
