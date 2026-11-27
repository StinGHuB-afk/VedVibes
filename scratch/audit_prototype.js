const fs = require('fs');

const content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');

console.log("=== Auditing PrototypePage.tsx ===");

// 1. Scan for raw unescaped quotes in JSX text nodes
// We want to make sure we don't have unescaped single quotes (') in paragraph text, e.g. "Delhi's", "agency's", etc.
// In JSX, any raw apostrophe in plain text can trigger React warnings (like "HTML entities must be escaped").
// Let's find any occurrences of words with single quotes not inside braces/quotes.
const lines = content.split('\n');
let insideJSX = false;
let braceCount = 0;

console.log("Checking for unescaped single quotes in JSX text...");
lines.forEach((line, index) => {
  // Simple check for text nodes containing single quotes
  // We look for patterns like: >...Delhi's...< or text with apostrophes outside of standard JS code
  if (line.includes("className=") || line.includes("id=")) {
    // This is probably JSX
    // Let's check if there are raw apostrophes in text content
    const match = line.match(/>[^<]*'[^<]*</);
    if (match) {
      console.log(`Line ${index + 1}: Potential unescaped apostrophe in text node: ${line.trim()}`);
    }
  }
});

// 2. Check useEffect cleanup to ensure everything created is destroyed
console.log("\nChecking useEffect cleanup...");
const useEffectMatch = content.match(/useEffect\(\(\) => \{([\s\S]*?)return \(\) => \{([\s\S]*?)\};/);
if (useEffectMatch) {
  const body = useEffectMatch[1];
  const cleanup = useEffectMatch[2];
  
  // Find all addEventListener calls in body
  const addListeners = [];
  const addRegex = /(\w+|document|window)\.addEventListener\(['"](\w+)['"]/g;
  let match;
  while ((match = addRegex.exec(body)) !== null) {
    addListeners.push({ target: match[1], event: match[2] });
  }
  
  // Find all removeEventListener calls in cleanup
  const removeListeners = [];
  const removeRegex = /(\w+|document|window)\.removeEventListener\(['"](\w+)['"]/g;
  while ((match = removeRegex.exec(cleanup)) !== null) {
    removeListeners.push({ target: match[1], event: match[2] });
  }
  
  console.log("Event Listeners Added:", addListeners);
  console.log("Event Listeners Removed:", removeListeners);
  
  // Find any missing cleanups
  addListeners.forEach(listener => {
    const isCleaned = removeListeners.some(r => r.target === listener.target && r.event === listener.event);
    if (!isCleaned) {
      console.warn(`WARNING: Listener on ${listener.target} for '${listener.event}' might not be removed in cleanup!`);
    }
  });
  
  // Check intervals/timers
  const intervals = [];
  const intervalRegex = /setInterval/g;
  if (intervalRegex.test(body) && !cleanup.includes("clearInterval")) {
    console.warn("WARNING: setInterval used but no clearInterval found in cleanup!");
  }
  
  const timeouts = [];
  const timeoutRegex = /setTimeout/g;
  if (timeoutRegex.test(body) && !cleanup.includes("clearTimeout")) {
    console.warn("WARNING: setTimeout used but no clearTimeout found in cleanup!");
  }
} else {
  console.log("No useEffect with cleanup found.");
}

console.log("=== Audit Complete ===");
