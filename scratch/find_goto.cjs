const fs = require('fs');
const content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');
const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('goTo') || line.includes('function goTo') || line.includes('goTo =')) {
    console.log(`Line ${i+1}: ${line.trim()}`);
  }
});
