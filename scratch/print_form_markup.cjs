const fs = require('fs');
const content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');
const startIdx = content.indexOf('<form id="cf"');
const endIdx = content.indexOf('</form>');
console.log(content.substring(startIdx, endIdx + 7));
