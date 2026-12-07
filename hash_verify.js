const crypto = require('crypto');
const passcode = 'Bhanu@8979';
const hash = crypto.createHash('sha256').update(passcode).digest('hex');
console.log(hash);
