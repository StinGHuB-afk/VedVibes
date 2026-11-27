const fs = require('fs');
const content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');
const regex = /\w+'\w+/g;
let match;
while ((match = regex.exec(content)) !== null) {
  // Print line number and the match
  const before = content.substring(0, match.index);
  const lineNo = before.split('\n').length;
  console.log(`Line ${lineNo}: ${match[0]}`);
}
