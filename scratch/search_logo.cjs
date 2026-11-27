const fs = require('fs');
const content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');
const startIdx = content.indexOf('// ── FLIP LOGO ──');
const endIdx = content.indexOf('// ── CONTACT FORM ──');
console.log(content.substring(startIdx, endIdx));
