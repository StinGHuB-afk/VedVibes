const fs = require('fs');

let src = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');

console.log("=== Running patch_all_checks.cjs ===");

// Normalize line endings to LF (\n) to make substring indexing 100% reliable
src = src.replace(/\r\n/g, '\n');

// ── TASK 1: HTML Character Escape Issues ──
const escapes = {
  "Delhi's": "Delhi&apos;s",
  "We've": "We&apos;ve",
  "Here's": "Here&apos;s",
  "we've": "we&apos;ve",
  "We'll": "We&apos;ll",
  "we'd": "we&apos;d",
  "it's": "it&apos;s",
  "what's": "what&apos;s",
  "we'll": "we&apos;ll",
  "Let's": "Let&apos;s",
  "What's": "What&apos;s"
};

// We only replace inside the return (JSX) part of the file to avoid JavaScript single-quote conflicts!
const returnIdx = src.indexOf('  return (\n    <>');
if (returnIdx === -1) {
  throw new Error("Could not find the start of the JSX return statement!");
}
let jsPart = src.substring(0, returnIdx);
let jsxPart = src.substring(returnIdx);

for (const [key, val] of Object.entries(escapes)) {
  const regex = new RegExp(`\\b${key}\\b`, 'g');
  jsxPart = jsxPart.replace(regex, val);
}

src = jsPart + jsxPart;

// ── TASK 3: Verify Form Structure and Attribute Layouts (select defaultValues & tabIndex) ──
src = src.replace(
  '<select id="fsv" name="service">',
  '<select id="fsv" name="service" defaultValue="">'
);
src = src.replace(
  '<option value="" disabled selected>Select a service...</option>',
  '<option value="" disabled>Select a service...</option>'
);
src = src.replace(
  '<select id="fb-r" name="budget">',
  '<select id="fb-r" name="budget" defaultValue="">'
);
src = src.replace(
  '<option value="" disabled selected>Select budget range...</option>',
  '<option value="" disabled>Select budget range...</option>'
);
src = src.replace(
  'tabIndex="-1"',
  'tabIndex={-1}'
);

// ── TASK 2 & 4: Audit & Isolate Async Event Loops + Clamp Coordinate Physics ──
const startHookIdx = src.indexOf('  useEffect(() => {');
const endHookIdx = src.indexOf('  return (\n    <>');

if (startHookIdx === -1 || endHookIdx === -1) {
  throw new Error(`Could not locate hook bounds! startHookIdx: ${startHookIdx}, endHookIdx: ${endHookIdx}`);
}

const stabilizedEffect = `  useEffect(() => {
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
      mx=Math.max(0, Math.min(e.clientX, window.innerWidth)); 
      my=Math.max(0, Math.min(e.clientY, window.innerHeight)); 
      if (dot) {
        dot.style.left=mx+'px'; 
        dot.style.top=my+'px';
      }
    };
    document.addEventListener('mousemove', onMouseMove);
    
    const onResize = () => {
      mx=Math.max(0, Math.min(mx, window.innerWidth));
      my=Math.max(0, Math.min(my, window.innerHeight));
      if (dot) {
        dot.style.left=mx+'px';
        dot.style.top=my+'px';
      }
    };
    window.addEventListener('resize', onResize, {passive:true});
    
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
      if (btt) btt.classList.toggle('on', window.scrollY>300);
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
    let revealObserver: IntersectionObserver | null = null;
    function revealFn(){
      if (revealObserver) {
        revealObserver.disconnect();
      }
      revealObserver=new IntersectionObserver(en=>{
        en.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');revealObserver?.unobserve(e.target);}});
      },{threshold:.1,rootMargin:'0px 0px -36px 0px'});
      document.querySelectorAll('.r:not(.on)').forEach(el=>revealObserver?.observe(el));
    }
    (window as any).reveal = revealFn;
    revealFn();

    // ── HERO TITLE WORD ANIMATION ──
    const titleWords=['We','Build','<em class="gold-text">Software,</em>','<em class="gold-text">Apps</em>','&amp;','Digital','Presence','That','Wins'];
    function startHeroAnimFn(){
      const h=document.getElementById('hero-h1');
      if (!h) return;
      h.innerHTML=titleWords.map((w,i)=>\`<span class="hw" style="transition-delay:\${i*.07}s">\${w}</span> \`).join('');
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        document.querySelectorAll('.hw').forEach(w=>w.classList.add('in'));
      }));
    }
    (window as any).startHeroAnim = startHeroAnimFn;

    // ── COUNTER ANIMATION ──
    let counterAnimIds: number[] = [];
    function startCountersFn(){
      counterAnimIds.forEach(id => cancelAnimationFrame(id));
      counterAnimIds = [];
      document.querySelectorAll('.hstat-n[data-t]').forEach(el=>{
        const target=+(el.getAttribute('data-t') || 0);
        const suffix=el.querySelector('span')?.outerHTML||'';
        const t0=performance.now(), dur=1800;
        (function upd(now){
          const prog=Math.min((now-t0)/dur,1), ease=1-Math.pow(1-prog,3);
          el.innerHTML=Math.round(ease*target)+suffix;
          if(prog<1) {
            const id = requestAnimationFrame(upd);
            counterAnimIds.push(id);
          }
        })(t0);
      });
    }
    (window as any).startCounters = startCountersFn;

    // ── FLIP LOGO ──
    const inner=document.getElementById('logo-inner');
    const flipEl=document.getElementById('logo-flip');
    let flipped=false, timer: ReturnType<typeof setInterval>;

    function flip(){
      flipped=!flipped;
      if (inner) inner.classList.toggle('flipped',flipped);
    }

    function startTimer(){
      clearInterval(timer);
      timer=setInterval(flip,4000);
    }
    startTimer();
    
    const onFlipEnter = () => { clearInterval(timer); flip(); };
    const onFlipLeave = () => { startTimer(); };
    if (flipEl) {
      flipEl.addEventListener('mouseenter', onFlipEnter);
      flipEl.addEventListener('mouseleave', onFlipLeave);
    }

    // ── FAQ ──
    const faqQList: Element[] = [];
    const onFaqClick = (e: Event) => {
      const item = (e.currentTarget as HTMLElement).closest('.faq-i');
      if (!item) return;
      const was = item.classList.contains('open');
      document.querySelectorAll('.faq-i.open').forEach(o => o.classList.remove('open'));
      if (!was) item.classList.add('open');
    };
    document.querySelectorAll('.faq-i').forEach(item => {
      const q = item.querySelector('.faq-q');
      if (q) {
        q.addEventListener('click', onFaqClick);
        faqQList.push(q);
      }
    });

    // ── CONTACT FORM ──
    const cf = document.getElementById('cf') as HTMLFormElement;
    const onFormSubmit = async function(this: HTMLFormElement, e: SubmitEvent) {
      e.preventDefault();
      const btn=document.getElementById('sbtn');
      const stat=document.getElementById('fstat');
      const key=(this.querySelector('[name="access_key"]') as HTMLInputElement)?.value;
      const name=(this.querySelector('[name="name"]') as HTMLInputElement)?.value.trim();
      const email=(this.querySelector('[name="email"]') as HTMLInputElement)?.value.trim();
      const msg=(this.querySelector('[name="message"]') as HTMLTextAreaElement)?.value.trim();

      if (!btn || !stat) return;

      if(!name||!email||!msg){stat.className='fs err';stat.textContent='⚠ Please fill in Name, Email, and Message.';return;}
      if(!/\S+@\S+\.\S+/.test(email)){stat.className='fs err';stat.textContent='⚠ Please enter a valid email address.';return;}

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
    };
    if (cf) {
      cf.addEventListener('submit', onFormSubmit as any);
    }

    return () => {
      clearTimeout(preloaderTimeout);
      cancelAnimationFrame(animFrame);
      counterAnimIds.forEach(id => cancelAnimationFrame(id));
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      clearInterval(timer);
      document.querySelectorAll('a,button,.card').forEach(el=>{
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
      if (hamBtn) hamBtn.removeEventListener('click', onHamClick);
      if (flipEl) {
        flipEl.removeEventListener('mouseenter', onFlipEnter);
        flipEl.removeEventListener('mouseleave', onFlipLeave);
      }
      faqQList.forEach(q => q.removeEventListener('click', onFaqClick));
      if (cf) cf.removeEventListener('submit', onFormSubmit as any);
      if (revealObserver) {
        revealObserver.disconnect();
      }
      if (typeof window !== 'undefined') {
        delete (window as any).goTo;
        delete (window as any).reveal;
        delete (window as any).startHeroAnim;
        delete (window as any).startCounters;
      }
    };
  }, []);\n\n`;

src = src.substring(0, startHookIdx) + stabilizedEffect + src.substring(endHookIdx);

fs.writeFileSync('src/pages/PrototypePage.tsx', src);
console.log("All structural engineering and stabilization checks applied successfully!");
