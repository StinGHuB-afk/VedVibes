const fs = require('fs');
const content = fs.readFileSync('src/prototype/prototype.css', 'utf-8');
const lines = content.split('\n');
lines.forEach((line, i) => {
  if (line.includes('cdot') || line.includes('cring') || line.includes('cursor')) {
    console.log(`Line ${i+1}: ${line.trim()}`);
  }
});
