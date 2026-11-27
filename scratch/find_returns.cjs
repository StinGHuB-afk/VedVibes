const fs = require('fs');
const content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');
const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('return (')) {
    console.log(`Line ${i+1}: ${line.trim()}`);
  }
});
