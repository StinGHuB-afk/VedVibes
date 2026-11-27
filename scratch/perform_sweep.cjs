const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'pages', 'PrototypePage.tsx');
let content = fs.readFileSync(filePath, 'utf-8');

// 1. Replace Web3Forms hidden input key value
content = content.replace(
  'value="YOUR_ACCESS_KEY_HERE"',
  'value="00000000-0000-0000-0000-000000000000"'
);

// 2. Perform case-preserving replacements of "agency" -> "company"
// We want to replace Agency with Company, agency with company, and AGENCY with COMPANY
// Let's do a precise replace with case checking
const words = [
  { from: 'Agency', to: 'Company' },
  { from: 'agency', to: 'company' },
  { from: 'AGENCY', to: 'COMPANY' }
];

let replacedCount = 0;

// Since words might contain substrings, let's do a precise string replacement on the entire file.
// We can use a regex with matching and custom callback, or do simple sequential replaces.
// Since the words have different cases, doing them in order of priority ensures no collision.
// Let's replace 'Agency' first, then 'agency', then 'AGENCY'.
// Wait! Let's make sure we do not break any code syntax or imports or anything.
// Let's perform a global search and replace using string.replaceAll or regex with global flag.
words.forEach(({ from, to }) => {
  const regex = new RegExp(from, 'g');
  const matches = content.match(regex);
  if (matches) {
    replacedCount += matches.length;
    content = content.replace(regex, to);
  }
});

fs.writeFileSync(filePath, content, 'utf-8');
console.log(`Successfully completed global copy sweep! Replaced ${replacedCount} occurrences of agency/Agency/AGENCY.`);
