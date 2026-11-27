const fs = require('fs');
let src = fs.readFileSync('src/pages/PrototypePage.tsx', 'utf-8');

// ── FIX 1: BTT threshold 500 → 300 ──
src = src.replace(
  "if (btt) btt.classList.toggle('on', window.scrollY>500);",
  "if (btt) btt.classList.toggle('on', window.scrollY>300);"
);

// ── FIX 2: BTT onClick — execute the scroll instead of commenting it ──
src = src.replace(
  `<button id="btt" onClick={(e) => { e.preventDefault(); /* window.scrollTo({top:0,behavior:'smooth'}) */ }} aria-label="Back to top">`,
  `<button id="btt" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">`
);

// ── FIX 3: Logo goTo nav click ──
src = src.replace(
  `onClick={(e) => { e.preventDefault(); /* gotoHome();return false; */ }} aria-label="VedVibes`,
  `onClick={(e) => { e.preventDefault(); (window as any).goTo('home'); }} aria-label="VedVibes`
);

// ── FIX 4: Desktop nav links ──
const navPages = ['home', 'services', 'work', 'about', 'contact'];
navPages.forEach(pg => {
  src = src.replace(
    `onClick={(e) => { e.preventDefault(); /* goTo('${pg}');return false; */ }} data-page="${pg}"`,
    `onClick={(e) => { e.preventDefault(); (window as any).goTo('${pg}'); }} data-page="${pg}"`
  );
});

// ── FIX 5: Mobile nav links ──
const mobPages = [
  { pg: 'home',     fn: 'goTo(\'home\');closeMob()' },
  { pg: 'services', fn: 'goTo(\'services\');closeMob()' },
  { pg: 'work',     fn: 'goTo(\'work\');closeMob()' },
  { pg: 'about',    fn: 'goTo(\'about\');closeMob()' },
  { pg: 'contact',  fn: 'goTo(\'contact\');closeMob()' },
];
mobPages.forEach(({ pg, fn }) => {
  src = src.replace(
    `onClick={(e) => { e.preventDefault(); /* ${fn};return false; */ }}`,
    `onClick={(e) => { e.preventDefault(); (window as any).goTo('${pg}'); }}`
  );
});

// ── FIX 6: Hero "View Our Work" button ──
src = src.replace(
  `onClick={(e) => { e.preventDefault(); /* goTo('work');return false; */ }} className="btn btn-o"`,
  `onClick={(e) => { e.preventDefault(); (window as any).goTo('work'); }} className="btn btn-o"`
);

// ── FIX 7: Footer goTo links (services x6, about, work, contact) ──
const footerLinks = ['services', 'services', 'services', 'services', 'services', 'services', 'about', 'work', 'contact'];
footerLinks.forEach(pg => {
  src = src.replace(
    `onClick={(e) => { e.preventDefault(); /* goTo('${pg}');return false; */ }}`,
    `onClick={(e) => { e.preventDefault(); (window as any).goTo('${pg}'); }}`
  );
});

// ── FIX 8: NodeJS.Timeout → ReturnType<typeof setInterval> ──
src = src.replace(
  'let flipped=false, timer: NodeJS.Timeout;',
  'let flipped=false, timer: ReturnType<typeof setInterval>;'
);

// ── FIX 9: tabIndex string → number ──
src = src.replace(
  'tabIndex="-1"',
  'tabIndex={-1}'
);

// ── FIX 10: reveal() void-call fix ──
src = src.replace(
  '    (window as any).reveal = function(){',
  '    const revealFn = function(){'
);
src = src.replace(
  '    (window as any).reveal();\n',
  '    (window as any).reveal = revealFn;\n    revealFn();\n'
);

// ── FIX 11: hero inner HTML uses class not className (it's injected as raw HTML) ──
src = src.replace(
  `['We','Build','<em className="gold-text">Software,</em>','<em className="gold-text">Apps</em>'`,
  `['We','Build','<em class="gold-text">Software,</em>','<em class="gold-text">Apps</em>'`
);
src = src.replace(
  '`<span className="hw" style="transition-delay:',
  '`<span class="hw" style="transition-delay:'
);

// ── FIX 12: Add hover + hamBtn cleanup to teardown ──
src = src.replace(
  `    return () => {
      clearTimeout(preloaderTimeout);
      cancelAnimationFrame(animFrame);
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      clearInterval(timer);
      if (typeof window !== 'undefined') {`,
  `    return () => {
      clearTimeout(preloaderTimeout);
      cancelAnimationFrame(animFrame);
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      clearInterval(timer);
      document.querySelectorAll('a,button,.card').forEach(el=>{
        el.removeEventListener('mouseenter', addHover);
        el.removeEventListener('mouseleave', removeHover);
      });
      if (hamBtn) hamBtn.removeEventListener('click', onHamClick);
      if (typeof window !== 'undefined') {`
);

fs.writeFileSync('src/pages/PrototypePage.tsx', src);
console.log('All patches applied successfully.');
