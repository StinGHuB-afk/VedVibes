const fs = require('fs');

let content = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');

// 1. Add useState import
content = content.replace(
  /import React, \{ useEffect \} from 'react';/,
  "import React, { useEffect, useState } from 'react';"
);

// 2. Add state variables and handlers inside the component, before useEffect
const stateCode = `
  const [activePage, setActivePage] = useState('home');
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [formStatus, setFormStatus] = useState({ class: 'fs', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMobNavOpen, setIsMobNavOpen] = useState(false);

  const goTo = (pg: string) => {
    setActivePage(pg);
    window.scrollTo({top:0,behavior:'smooth'});
    setIsMobNavOpen(false);
    setTimeout(() => { if (typeof window !== 'undefined' && (window as any).reveal) (window as any).reveal(); },150);
  };
  
  const handleFaqToggle = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const key=(form.querySelector('[name="access_key"]') as HTMLInputElement)?.value;
    const name=(form.querySelector('[name="name"]') as HTMLInputElement)?.value.trim();
    const email=(form.querySelector('[name="email"]') as HTMLInputElement)?.value.trim();
    const msg=(form.querySelector('[name="message"]') as HTMLTextAreaElement)?.value.trim();

    if(!name||!email||!msg){
      setFormStatus({class: 'fs err', text: '⚠ Please fill in Name, Email, and Message.'});
      return;
    }
    if(!/\\S+@\\S+\\.\\S+/.test(email)){
      setFormStatus({class: 'fs err', text: '⚠ Please enter a valid email address.'});
      return;
    }

    setIsSubmitting(true);
    setFormStatus({class: 'fs', text: ''});

    if(key==='YOUR_ACCESS_KEY_HERE'){
      const sub=encodeURIComponent(\`New Inquiry from \${name} — VedVibes Delhi\`);
      const phone = (form.querySelector('[name="phone"]') as HTMLInputElement)?.value;
      const company = (form.querySelector('[name="company"]') as HTMLInputElement)?.value;
      const service = (form.querySelector('[name="service"]') as HTMLSelectElement)?.value;
      const budget = (form.querySelector('[name="budget"]') as HTMLSelectElement)?.value;
      
      const body=encodeURIComponent(\`Name: \${name}\\nEmail: \${email}\\nPhone: \${phone}\\nCompany: \${company}\\nService: \${service}\\nBudget: \${budget}\\n\\nMessage:\\n\${msg}\`);
      window.location.href=\`mailto:vedvibesss@gmail.com?subject=\${sub}&body=\${body}\`;
      
      setFormStatus({class: 'fs ok', text: '✓ Opening email client. (Activate Web3Forms for instant delivery without opening email.)'});
      setIsSubmitting(false);
      return;
    }

    try{
      const res=await fetch('https://api.web3forms.com/submit',{
        method:'POST',
        headers:{'Accept':'application/json'},
        body:new FormData(form)
      });
      const json=await res.json();
      if(json.success){
        setFormStatus({class: 'fs ok', text: '✓ Message sent to VedVibes! We will respond within 24 hours. Thank you.'});
        form.reset();
      } else throw new Error(json.message||'Failed');
    }catch(err){
      setFormStatus({class: 'fs err', text: '✗ Something went wrong. Please WhatsApp us at +91 88825 26355 directly.'});
    }finally{
      setIsSubmitting(false);
    }
  };

`;

content = content.replace(
  /export default function PrototypePage\(\) \{\s+useEffect\(\(\) => \{/,
  `export default function PrototypePage() {${stateCode}  useEffect(() => {`
);

// 3. Remove vanilla JS for Hamburger, Navigation, FAQ, Contact Form from useEffect
content = content.replace(/\/\/ ── HAMBURGER ──[\s\S]*?\/\/ ── NAVIGATION ──/, '// ── NAVIGATION ──');
content = content.replace(/\/\/ ── NAVIGATION ──[\s\S]*?\/\/ ── REVEAL ANIMATIONS ──/, '// ── REVEAL ANIMATIONS ──');
content = content.replace(/\/\/ ── FAQ ──[\s\S]*?\/\/ ── CONTACT FORM ──/, '// ── CONTACT FORM ──');
content = content.replace(/\/\/ ── CONTACT FORM ──[\s\S]*?return \(\) => \{/, 'return () => {');
content = content.replace(/delete \(window as any\)\.goTo;\s+/, '');

// 4. Update nav links in JSX
content = content.replace(/onClick=\{\(e\) => \{ e\.preventDefault\(\); \/\* goTo\('([^']+)'\);(?:closeMob\(\);)?return false; \*\/ \}\}/g, "onClick={(e) => { e.preventDefault(); goTo('$1'); }}");
content = content.replace(/onClick=\{\(e\) => \{ e\.preventDefault\(\); \/\* gotoHome\(\);return false; \*\/ \}\}/g, "onClick={(e) => { e.preventDefault(); goTo('home'); }}");
content = content.replace(/data-page="([^"]+)"/g, (match, pg) => {
  return `${match} className={activePage === '${pg}' ? 'active' : ''}`;
});

// 5. Update pages to use activePage
content = content.replace(/<div id="home" className="page active">/g, '<div id="home" className={`page ${activePage === \'home\' ? \'active\' : \'\'}`}>');
content = content.replace(/<div id="([^"]+)" className="page">/g, '<div id="$1" className={`page ${activePage === \'$1\' ? \'active\' : \'\'}`}>');

// 6. Update Hamburger and MobNav
content = content.replace(/<button className="ham" id="ham-btn" aria-label="Toggle mobile menu" aria-expanded="false">/, '<button className={`ham ${isMobNavOpen ? \'open\' : \'\'}`} id="ham-btn" aria-label="Toggle mobile menu" aria-expanded={isMobNavOpen} onClick={() => setIsMobNavOpen(!isMobNavOpen)}>');
content = content.replace(/<div className="mob-nav" id="mob-nav">/, '<div className={`mob-nav ${isMobNavOpen ? \'open\' : \'\'}`} id="mob-nav">');

// 7. Update FAQ
let faqIndex = 0;
content = content.replace(/<div className="faq-i">/g, () => {
  const replacement = `<div className={\`faq-i \${openFaq === ${faqIndex} ? 'open' : ''}\`}>`;
  faqIndex++;
  return replacement;
});
faqIndex = 0;
content = content.replace(/<div className="faq-q">/g, () => {
  const replacement = `<div className="faq-q" onClick={() => handleFaqToggle(${faqIndex})}>`;
  faqIndex++;
  return replacement;
});

// 8. Update Form
content = content.replace(/<form id="cf" noValidate>/, '<form id="cf" noValidate onSubmit={handleFormSubmit}>');
content = content.replace(/<button type="submit" className="btn btn-g" id="sbtn" style=\{\{ width: '100%', justifyContent: 'center' \}\}>Send Message →<\/button>/, '<button type="submit" className="btn btn-g" id="sbtn" style={{ width: \'100%\', justifyContent: \'center\', opacity: isSubmitting ? 0.7 : 1, pointerEvents: isSubmitting ? \'none\' : \'auto\' }}>{isSubmitting ? \'Sending...\' : \'Send Message →\'}</button>');
content = content.replace(/<div id="fstat" className="fs"><\/div>/, '<div id="fstat" className={formStatus.class}>{formStatus.text}</div>');


fs.writeFileSync('src/pages/PrototypePage.tsx', content);
console.log('Successfully migrated stateful logic.');
