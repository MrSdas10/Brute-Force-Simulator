// Sample Test Data Generator
// Run this in your Node.js environment to generate test passwords and hashes

const bcrypt = require('bcrypt');

// Test Passwords
const testPasswords = [
  'password123',
  'admin@2024',
  'cybersecurity',
  'letmein',
  'trustno1',
  'sunshine',
  'princess',
  '123456789',
  'qwerty123',
  'monkey456',
  'dragon789',
  'welcome123',
  'football',
  'baseball',
  'iloveyou',
];

// Generate Wordlist
console.log('=== PASSWORD WORDLIST ===\n');
testPasswords.forEach(pwd => console.log(pwd));
console.log('\n');

// Generate Bcrypt Hashes
console.log('=== BCRYPT HASHES ===\n');
(async () => {
  for (const password of testPasswords) {
    const hash = await bcrypt.hash(password, 10);
    console.log(`Password: ${password}`);
    console.log(`Hash:     ${hash}`);
    console.log('');
  }
})();

// Additional Test Usernames
console.log('=== TEST USERNAMES ===\n');
const testUsernames = [
  'admin',
  'root',
  'user',
  'test',
  'guest',
  'administrator',
  'superuser',
  'webadmin',
];

testUsernames.forEach(user => console.log(user));
