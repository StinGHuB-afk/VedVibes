const fs = require('fs');

const htmlContent = fs.readFileSync('src/prototype/prototype.html', 'utf-8');

// extract the body content
const bodyStart = htmlContent.indexOf('<body>') + 6;
const bodyEnd = htmlContent.indexOf('</body>');
let bodyHtml = htmlContent.substring(bodyStart, bodyEnd);

// extract scripts
const scriptStart = bodyHtml.indexOf('<script>');
const scriptEnd = bodyHtml.indexOf('</script>') + 9;
const scriptContent = bodyHtml.substring(scriptStart, scriptEnd);
bodyHtml = bodyHtml.replace(scriptContent, '');

// regex replacements
let jsx = bodyHtml;

// class -> className
jsx = jsx.replace(/class="/g, 'className="');
// for -> htmlFor
jsx = jsx.replace(/for="/g, 'htmlFor="');
// autocomplete -> autoComplete
jsx = jsx.replace(/autocomplete="/g, 'autoComplete="');
// tabindex -> tabIndex
jsx = jsx.replace(/tabindex="/g, 'tabIndex="');
// novalidate -> noValidate
jsx = jsx.replace(/novalidate/g, 'noValidate');
// itemscope -> itemScope, itemtype -> itemType, itemprop -> itemProp
jsx = jsx.replace(/itemscope/g, 'itemScope');
jsx = jsx.replace(/itemtype/g, 'itemType');
jsx = jsx.replace(/itemprop/g, 'itemProp');

// HTML comments to JSX comments (s flag = dotAll, so multi-line comments match)
jsx = jsx.replace(/<!--([\s\S]*?)-->/g, (_, inner) => {
  // Collapse multi-line comment content to a single line
  const cleaned = inner.replace(/\r?\n/g, ' ').replace(/\s+/g, ' ').trim();
  return `{/* ${cleaned} */}`;
});

// fix the <polyline points="18 15 12 9 6 15"></polyline> by just removing the closing tag
jsx = jsx.replace(/<\/polyline>/g, '');
// fix any </input>, </img>, etc if they exist
jsx = jsx.replace(/<\/input>/g, '');
jsx = jsx.replace(/<\/img>/g, '');

// unclosed tags
jsx = jsx.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
jsx = jsx.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
jsx = jsx.replace(/<circle([^>]*[^\/])>/g, '<circle$1 />');
jsx = jsx.replace(/<rect([^>]*[^\/])>/g, '<rect$1 />');
jsx = jsx.replace(/<path([^>]*[^\/])>/g, '<path$1 />');
jsx = jsx.replace(/<polyline([^>]*[^\/])>/g, '<polyline$1 />');

// style strings to objects
jsx = jsx.replace(/style="([^"]+)"/g, (match, p1) => {
  const styles = p1.split(';').filter(s => s.trim());
  const obj = {};
  styles.forEach(s => {
    let [key, ...vals] = s.split(':');
    if (key && vals.length > 0) {
      key = key.trim();
      let val = vals.join(':').trim();
      
      // Handle URL parsing issues if any exist, e.g. url(...)
      // camelCase key unless it's a CSS variable
      if (!key.startsWith('--')) {
        key = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
        key = key.replace(/^-webkit-/, 'Webkit').replace(/^-ms-/, 'ms');
      }
      obj[key] = val;
    }
  });
  
  // Format object as string
  const entries = Object.entries(obj).map(([k, v]) => {
    if (k.startsWith('--')) {
      return `'${k}': '${v}'`;
    }
    return `${k}: '${v.replace(/'/g, "\\'")}'`;
  });
  
  const hasCssVar = Object.keys(obj).some(k => k.startsWith('--'));
  
  if (hasCssVar) {
     return `style={{ ${entries.join(', ')} } as React.CSSProperties}`;
  } else {
     return `style={{ ${entries.join(', ')} }}`;
  }
});

// SVG attrs
const svgAttrs = ['stroke-width', 'stroke-linecap', 'stroke-linejoin', 'viewBox', 'fill-rule'];
svgAttrs.forEach(attr => {
  let camel = attr.replace(/-([a-z])/g, g => g[1].toUpperCase());
  if (attr === 'viewBox') camel = 'viewBox'; // already camel
  const regex = new RegExp(`${attr}="`, 'g');
  jsx = jsx.replace(regex, `${camel}="`);
});

// Inline onclick handlers -> remove or convert
// Keep them functional but wrap them since goTo is a global function
jsx = jsx.replace(/onClick="([^"]+)"/g, `onClick={(e) => { e.preventDefault(); /* $1 */ }}`);
jsx = jsx.replace(/onclick="([^"]+)"/g, `onClick={(e) => { e.preventDefault(); /* $1 */ }}`);

// Replace <br> -> <br />
jsx = jsx.replace(/<br>/g, '<br />');

const template = `import React, { useEffect } from 'react';
import '../prototype/prototype.css';

export default function PrototypePage() {
  
  useEffect(() => {
    // ── PRELOADER ──
    const preloaderTimeout = setTimeout(()=>{
      const p = document.getElementById('preloader');
      if (p) p.classList.add('out');
      if (typeof window !== 'undefined' && (window as any).startHeroAnim) (window as any).startHeroAnim();
      if (typeof window !== 'undefined' && (window as any).startCounters) (window as any).startCounters();
    }, 1950);

    // ── CURSOR ──
    const dot=document.getElementById('cdot'), ring=document.getElementById('cring');
    let mx=0, my=0, rx=0, ry=0;
    let animFrame: number;
    const onMouseMove = (e: MouseEvent) => {
      mx=e.clientX; my=e.clientY; 
      if (dot) {
        dot.style.left=mx+'px'; 
        dot.style.top=my+'px';
      }
    };
    document.addEventListener('mousemove', onMouseMove);
    
    function animR(){
      rx+=(mx-rx)*.11; ry+=(my-ry)*.11; 
      if (ring) {
        ring.style.left=rx+'px'; 
        ring.style.top=ry+'px';
      }
      animFrame = requestAnimationFrame(animR);
    }
    animR();

    const addHover = () => { if(ring) { ring.style.width='46px';ring.style.height='46px';ring.style.borderColor='rgba(201,162,83,.7)'; } };
    const removeHover = () => { if(ring) { ring.style.width='30px';ring.style.height='30px';ring.style.borderColor='rgba(201,162,83,.45)'; } };
    
    document.querySelectorAll('a,button,.card').forEach(el=>{
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });

    // ── SCROLL EVENTS ──
    const onScroll = () => {
      const p = window.scrollY/(document.body.scrollHeight-window.innerHeight)*100;
      const prog = document.getElementById('prog');
      if (prog) prog.style.width=p+'%';
      
      const nav = document.getElementById('main-nav');
      if (nav) nav.classList.toggle('scrolled', window.scrollY>30);
      
      const btt = document.getElementById('btt');
      if (btt) btt.classList.toggle('on', window.scrollY>500);
      if (typeof window !== 'undefined' && (window as any).reveal) (window as any).reveal();
    };
    window.addEventListener('scroll', onScroll, {passive:true});

    // ── HAMBURGER ──
    const hamBtn=document.getElementById('ham-btn');
    const mobNav=document.getElementById('mob-nav');
    const onHamClick = () => {
      if (!hamBtn || !mobNav) return;
      const o=hamBtn.classList.toggle('open');
      mobNav.classList.toggle('open',o);
      hamBtn.setAttribute('aria-expanded', o ? 'true' : 'false');
    };
    if (hamBtn) hamBtn.addEventListener('click', onHamClick);

    // ── NAVIGATION ──
    (window as any).goTo = function(pg: string){
      document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
      const el=document.getElementById(pg);
      if(el)el.classList.add('active');
      document.querySelectorAll('[data-page]').forEach((a: any)=>a.classList.toggle('active',a.dataset.page===pg));
      window.scrollTo({top:0,behavior:'smooth'});
      if (hamBtn && mobNav) {
        hamBtn.classList.remove('open');
        mobNav.classList.remove('open');
        hamBtn.setAttribute('aria-expanded','false');
      }
      setTimeout(() => { if (typeof window !== 'undefined' && (window as any).reveal) (window as any).reveal(); },150);
    };

    // ── REVEAL ANIMATIONS ──
    (window as any).reveal = function(){
      const obs=new IntersectionObserver(en=>{
        en.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');obs.unobserve(e.target);}});
      },{threshold:.1,rootMargin:'0px 0px -36px 0px'});
      document.querySelectorAll('.r:not(.on)').forEach(el=>obs.observe(el));
    }
    (window as any).reveal();

    // ── HERO TITLE WORD ANIMATION ──
    const titleWords=['We','Build','<em className="gold-text">Software,</em>','<em className="gold-text">Apps</em>','&amp;','Digital','Presence','That','Wins'];
    (window as any).startHeroAnim = function(){
      const h=document.getElementById('hero-h1');
      if (!h) return;
      h.innerHTML=titleWords.map((w,i)=>\`<span className="hw" style="transition-delay:\${i*.07}s">\${w}</span> \`).join('');
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        document.querySelectorAll('.hw').forEach(w=>w.classList.add('in'));
      }));
    }

    // ── COUNTER ANIMATION ──
    (window as any).startCounters = function(){
      document.querySelectorAll('.hstat-n[data-t]').forEach(el=>{
        const target=+(el.getAttribute('data-t') || 0);
        const suffix=el.querySelector('span')?.outerHTML||'';
        const t0=performance.now(), dur=1800;
        (function upd(now){
          const prog=Math.min((now-t0)/dur,1), ease=1-Math.pow(1-prog,3);
          el.innerHTML=Math.round(ease*target)+suffix;
          if(prog<1)requestAnimationFrame(upd);
        })(t0);
      });
    }

    // ── FLIP LOGO ──
    const inner=document.getElementById('logo-inner');
    const flipEl=document.getElementById('logo-flip');
    let flipped=false, timer: NodeJS.Timeout;

    function flip(){
      flipped=!flipped;
      if (inner) inner.classList.toggle('flipped',flipped);
    }

    function startTimer(){
      clearInterval(timer);
      timer=setInterval(flip,4000);
    }
    startTimer();
    
    if (flipEl) {
      flipEl.addEventListener('mouseenter',()=>{ clearInterval(timer); flip(); });
      flipEl.addEventListener('mouseleave',()=>{ startTimer(); });
    }

    // ── FAQ ──
    document.querySelectorAll('.faq-i').forEach(item=>{
      item.querySelector('.faq-q')?.addEventListener('click',()=>{
        const was=item.classList.contains('open');
        document.querySelectorAll('.faq-i.open').forEach(o=>o.classList.remove('open'));
        if(!was)item.classList.add('open');
      });
    });

    // ── CONTACT FORM ──
    const cf = document.getElementById('cf') as HTMLFormElement;
    if (cf) {
      cf.addEventListener('submit', async function(e){
        e.preventDefault();
        const btn=document.getElementById('sbtn');
        const stat=document.getElementById('fstat');
        const key=(this.querySelector('[name="access_key"]') as HTMLInputElement)?.value;
        const name=(this.querySelector('[name="name"]') as HTMLInputElement)?.value.trim();
        const email=(this.querySelector('[name="email"]') as HTMLInputElement)?.value.trim();
        const msg=(this.querySelector('[name="message"]') as HTMLTextAreaElement)?.value.trim();

        if (!btn || !stat) return;

        if(!name||!email||!msg){stat.className='fs err';stat.textContent='⚠ Please fill in Name, Email, and Message.';return;}
        if(!/\\S+@\\S+\\.\\S+/.test(email)){stat.className='fs err';stat.textContent='⚠ Please enter a valid email address.';return;}

        btn.textContent='Sending...';btn.style.opacity='.7';btn.style.pointerEvents='none';
        stat.className='fs';stat.textContent='';

        if(key==='YOUR_ACCESS_KEY_HERE'){
          const sub=encodeURIComponent(\`New Inquiry from \${name} — VedVibes Delhi\`);
          const phone = (this.querySelector('[name="phone"]') as HTMLInputElement)?.value;
          const company = (this.querySelector('[name="company"]') as HTMLInputElement)?.value;
          const service = (this.querySelector('[name="service"]') as HTMLSelectElement)?.value;
          const budget = (this.querySelector('[name="budget"]') as HTMLSelectElement)?.value;
          
          const body=encodeURIComponent(\`Name: \${name}\\nEmail: \${email}\\nPhone: \${phone}\\nCompany: \${company}\\nService: \${service}\\nBudget: \${budget}\\n\\nMessage:\\n\${msg}\`);
          window.location.href=\`mailto:vedvibesss@gmail.com?subject=\${sub}&body=\${body}\`;
          btn.textContent='Send Message →';btn.style.opacity='';btn.style.pointerEvents='';
          stat.className='fs ok';stat.textContent='✓ Opening email client. (Activate Web3Forms for instant delivery without opening email.)';
          return;
        }

        try{
          const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Accept':'application/json'},body:new FormData(this)});
          const json=await res.json();
          if(json.success){
            stat.className='fs ok';stat.textContent='✓ Message sent to VedVibes! We will respond within 24 hours. Thank you.';
            this.reset();
          }else throw new Error(json.message||'Failed');
        }catch{
          stat.className='fs err';stat.textContent='✗ Something went wrong. Please WhatsApp us at +91 88825 26355 directly.';
        }finally{
          btn.textContent='Send Message →';btn.style.opacity='';btn.style.pointerEvents='';
        }
      });
    }

    return () => {
      clearTimeout(preloaderTimeout);
      cancelAnimationFrame(animFrame);
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      clearInterval(timer);
      if (typeof window !== 'undefined') {
        delete (window as any).goTo;
        delete (window as any).reveal;
        delete (window as any).startHeroAnim;
        delete (window as any).startCounters;
      }
    };
  }, []);

  return (
    <>
${jsx}
    </>
  );
}
`;

fs.writeFileSync('src/pages/PrototypePage.tsx', template);
console.log("Converted successfully to src/pages/PrototypePage.tsx.");
