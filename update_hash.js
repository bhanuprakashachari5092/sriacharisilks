const fs = require('fs');
const crypto = require('crypto');
const path = 'c:/Users/Banu Prakash/OneDrive/Desktop/online silks/frontend/src/pages/AdminLogin.jsx';
const passcode = 'Bhanu@8979';
const hash = crypto.createHash('sha256').update(passcode).digest('hex');

let content = fs.readFileSync(path, 'utf8');
content = content.replace(/const targetHash = ".*";/, `const targetHash = "${hash}";`);
fs.writeFileSync(path, content);
console.log('Updated with hash:', hash);
