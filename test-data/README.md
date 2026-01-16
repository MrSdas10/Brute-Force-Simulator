# Test Data for Password Auditing Lab

## Sample Hashes

The hash in `sample-hash.txt` corresponds to the password: `password123`

Bcrypt Hash Details:
```
Hash:     $2b$10$XQpKIy8ht4kNfXxWW5pAXOSYXqjV4FGk8Bc8Rq1V5HZqHq4CtBdLu
Password: password123
Cost:     10 rounds
Algorithm: bcrypt
```

## How to Use Test Data

### Quick Test
1. Copy hash from `sample-hash.txt`
2. Paste into "Target Password Hash" field
3. Use passwords from `sample-passwords.txt` as wordlist
4. If "password123" is in your wordlist, audit should succeed

### Generate Your Own Hashes

Using Node.js:
```javascript
const bcrypt = require('bcrypt');

// Hash a password
const password = 'mypassword123';
const hash = bcrypt.hashSync(password, 10);
console.log(hash);
```

Using CLI:
```bash
# Install bcrypt CLI
npm install -g bcrypt-cli

# Hash a password
bcrypt "mypassword"
```

### Custom Wordlists

Format: One password per line
```
password123
admin@2024
letmein
trustno1
```

## Common Weak Passwords

These are commonly used passwords in wordlists:
- password, 123456, 12345678
- qwerty, abc123, monkey, 1234567
- letmein, trustno1, dragon, baseball
- iloveyou, master, sunshine, princess
- football, welcome, passw0rd, 12345

## Password Strength Guidelines

**Weak Passwords (Don't Use):**
- Short length (< 8 chars)
- Only lowercase letters
- Only numbers
- Dictionary words
- Sequential patterns (123, abc, qwerty)
- Personal info (birth date, names)

**Strong Passwords (Use These):**
- 12+ characters minimum
- Mix of uppercase, lowercase, numbers, special chars
- No dictionary words or patterns
- No personal information
- Unique for each service
- Changed regularly

## Testing Checklist

- [ ] Backend server running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can access http://localhost:3000
- [ ] Authorization disclaimer displays
- [ ] Can paste sample hash
- [ ] Can upload wordlist
- [ ] Audit starts and shows progress
- [ ] Results display correctly
- [ ] Can download PDF report
- [ ] Can download HTML report
- [ ] Can download JSON report

## Security Notes

⚠️ **These are test passwords only**
- Never use these passwords in production
- Never share bcrypt hashes publicly
- Never test on systems without permission
- Always use strong, unique passwords

---

For more information, see README.md and SETUP.md
