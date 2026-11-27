const fs = require('fs');
const content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');
const lines = content.split('\n');
for (let i = 185; i < 220; i++) {
  console.log(`${i+1}: ${lines[i]}`);
}
