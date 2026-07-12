
// ── AUTO YEAR IN FOOTER ──────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear();

// ── FADE-IN ON SCROLL ────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

// Add fade-in class to all cards and sections
document.querySelectorAll(
  '.about-card, .exp-card, .proj-card, .link-card, .section-header'
).forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

// ── SMOOTH NAV HIGHLIGHT ─────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#b07cc0';
    }
  });
});

// Bunny 1 — sitting, looking left, bottom left
const bunny1 = `
<svg width="110" height="130" viewBox="0 0 110 130" xmlns="http://www.w3.org/2000/svg">
  <!-- left ear -->
  <ellipse cx="38" cy="28" rx="11" ry="26" fill="white" stroke="#2a2a2a" stroke-width="2.2"/>
  <ellipse cx="38" cy="30" rx="5.5" ry="18" fill="#f5d5c5"/>
  <!-- right ear -->
  <ellipse cx="62" cy="24" rx="11" ry="26" fill="white" stroke="#2a2a2a" stroke-width="2.2"/>
  <ellipse cx="62" cy="26" rx="5.5" ry="18" fill="#f5d5c5"/>
  <!-- body -->
  <ellipse cx="55" cy="98" rx="36" ry="30" fill="white" stroke="#2a2a2a" stroke-width="2.5"/>
  <!-- tummy -->
  <ellipse cx="55" cy="104" rx="22" ry="18" fill="#f0ece8" stroke="none"/>
  <!-- head -->
  <circle cx="55" cy="62" r="30" fill="white" stroke="#2a2a2a" stroke-width="2.5"/>
  <!-- left paw -->
  <ellipse cx="28" cy="118" rx="14" ry="8" fill="white" stroke="#2a2a2a" stroke-width="2"/>
  <!-- right paw -->
  <ellipse cx="78" cy="122" rx="14" ry="8" fill="white" stroke="#2a2a2a" stroke-width="2"/>
  <!-- whiskers left -->
  <line x1="20" y1="64" x2="42" y2="66" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <line x1="20" y1="68" x2="42" y2="68" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <line x1="22" y1="72" x2="42" y2="70" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <!-- whiskers right -->
  <line x1="90" y1="64" x2="68" y2="66" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <line x1="90" y1="68" x2="68" y2="68" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <line x1="88" y1="72" x2="68" y2="70" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <!-- eyes -->
  <circle cx="44" cy="58" r="6" fill="#1a1a1a"/>
  <circle cx="66" cy="58" r="6" fill="#1a1a1a"/>
  <circle cx="46" cy="55" r="2" fill="white"/>
  <circle cx="68" cy="55" r="2" fill="white"/>
  <!-- nose -->
  <ellipse cx="55" cy="68" rx="3" ry="2" fill="#e8a090"/>
  <!-- mouth -->
  <path d="M51 71 Q55 75 59 71" fill="none" stroke="#c08070" stroke-width="1.5" stroke-linecap="round"/>
  <!-- cheeks -->
  <ellipse cx="40" cy="68" rx="8" ry="5" fill="#f9c5c5" opacity="0.55"/>
  <ellipse cx="70" cy="68" rx="8" ry="5" fill="#f9c5c5" opacity="0.55"/>
  <!-- tail -->
  <circle cx="88" cy="95" r="10" fill="white" stroke="#2a2a2a" stroke-width="2"/>
</svg>`;
 
// Bunny 2 — holding tulips, bottom right
const bunny2 = `
<svg width="130" height="150" viewBox="0 0 130 150" xmlns="http://www.w3.org/2000/svg">
  <!-- left ear straight up -->
  <ellipse cx="44" cy="28" rx="11" ry="26" fill="white" stroke="#2a2a2a" stroke-width="2.2"/>
  <ellipse cx="44" cy="30" rx="5.5" ry="18" fill="#f5d5c5"/>
  <!-- right ear tilted -->
  <ellipse cx="70" cy="24" rx="10" ry="25" fill="white" stroke="#2a2a2a" stroke-width="2.2" transform="rotate(8,70,24)"/>
  <ellipse cx="70" cy="26" rx="5" ry="17" fill="#f5d5c5" transform="rotate(8,70,26)"/>
  <!-- body -->
  <ellipse cx="58" cy="108" rx="36" ry="32" fill="white" stroke="#2a2a2a" stroke-width="2.5"/>
  <!-- tummy -->
  <ellipse cx="58" cy="114" rx="22" ry="20" fill="#f0ece8"/>
  <!-- head -->
  <circle cx="58" cy="68" r="30" fill="white" stroke="#2a2a2a" stroke-width="2.5"/>
  <!-- arm holding tulips -->
  <path d="M30 105 Q18 90 22 75" fill="none" stroke="white" stroke-width="10" stroke-linecap="round"/>
  <path d="M30 105 Q18 90 22 75" fill="none" stroke="#2a2a2a" stroke-width="2.2" stroke-linecap="round"/>
  <!-- tulip stems -->
  <line x1="22" y1="75" x2="18" y2="48" stroke="#6aaa60" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="26" y1="72" x2="28" y2="42" stroke="#6aaa60" stroke-width="2.5" stroke-linecap="round"/>
  <line x1="18" y1="72" x2="10" y2="46" stroke="#6aaa60" stroke-width="2.5" stroke-linecap="round"/>
  <!-- tulip leaves -->
  <path d="M20 62 Q10 58 12 50" fill="none" stroke="#6aaa60" stroke-width="2" stroke-linecap="round"/>
  <path d="M26 65 Q34 60 32 52" fill="none" stroke="#6aaa60" stroke-width="2" stroke-linecap="round"/>
  <!-- tulip flowers -->
  <ellipse cx="18" cy="44" rx="6" ry="9" fill="#f06080" stroke="#c04060" stroke-width="1.2"/>
  <ellipse cx="14" cy="46" rx="5" ry="8" fill="#f080a0" stroke="#c04060" stroke-width="1.2"/>
  <ellipse cx="28" cy="38" rx="6" ry="9" fill="#e85070" stroke="#c04060" stroke-width="1.2"/>
  <ellipse cx="10" cy="42" rx="5" ry="8" fill="#f490b0" stroke="#c04060" stroke-width="1.2"/>
  <!-- right paw -->
  <ellipse cx="84" cy="128" rx="14" ry="8" fill="white" stroke="#2a2a2a" stroke-width="2"/>
  <!-- whiskers -->
  <line x1="22" y1="70" x2="44" y2="72" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <line x1="22" y1="74" x2="44" y2="74" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <line x1="94" y1="70" x2="72" y2="72" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <line x1="94" y1="74" x2="72" y2="74" stroke="#aaa" stroke-width="1" stroke-linecap="round"/>
  <!-- eyes — looking at flowers -->
  <circle cx="46" cy="64" r="6" fill="#1a1a1a"/>
  <circle cx="68" cy="62" r="6" fill="#1a1a1a"/>
  <circle cx="48" cy="61" r="2" fill="white"/>
  <circle cx="70" cy="59" r="2" fill="white"/>
  <!-- nose -->
  <ellipse cx="58" cy="74" rx="3" ry="2" fill="#e8a090"/>
  <path d="M54 77 Q58 81 62 77" fill="none" stroke="#c08070" stroke-width="1.5" stroke-linecap="round"/>
  <!-- cheeks -->
  <ellipse cx="43" cy="74" rx="8" ry="5" fill="#f9c5c5" opacity="0.55"/>
  <ellipse cx="73" cy="74" rx="8" ry="5" fill="#f9c5c5" opacity="0.55"/>
  <!-- tail -->
  <circle cx="90" cy="104" r="10" fill="white" stroke="#2a2a2a" stroke-width="2"/>
</svg>`;
 
// Bunny 3 — peeking, top right corner
const bunny3 = `
<svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <!-- ears peeking up -->
  <ellipse cx="36" cy="30" rx="10" ry="24" fill="white" stroke="#2a2a2a" stroke-width="2.2"/>
  <ellipse cx="36" cy="32" rx="5" ry="16" fill="#f5d5c5"/>
  <ellipse cx="60" cy="26" rx="10" ry="24" fill="white" stroke="#2a2a2a" stroke-width="2.2"/>
  <ellipse cx="60" cy="28" rx="5" ry="16" fill="#f5d5c5"/>
  <!-- just the top of the head peeking -->
  <path d="M15 80 Q15 48 48 46 Q82 46 82 80" fill="white" stroke="#2a2a2a" stroke-width="2.5"/>
  <!-- little paws on edge -->
  <ellipse cx="24" cy="82" rx="12" ry="7" fill="white" stroke="#2a2a2a" stroke-width="2"/>
  <ellipse cx="72" cy="82" rx="12" ry="7" fill="white" stroke="#2a2a2a" stroke-width="2"/>
  <!-- eyes peeking -->
  <circle cx="38" cy="66" r="6" fill="#1a1a1a"/>
  <circle cx="60" cy="66" r="6" fill="#1a1a1a"/>
  <circle cx="40" cy="63" r="2" fill="white"/>
  <circle cx="62" cy="63" r="2" fill="white"/>
  <!-- tiny nose -->
  <ellipse cx="49" cy="74" rx="2.5" ry="1.8" fill="#e8a090"/>
  <!-- cheeks -->
  <ellipse cx="34" cy="74" rx="7" ry="4" fill="#f9c5c5" opacity="0.5"/>
  <ellipse cx="64" cy="74" rx="7" ry="4" fill="#f9c5c5" opacity="0.5"/>
  <!-- sparkle near eye -->
  <text x="68" y="58" font-size="10" fill="#f9c5c5">✦</text>
</svg>`;
 
// Bunny 4 — side view running, mid page left
const bunny4 = `
<svg width="115" height="115" viewBox="0 0 115 115" xmlns="http://www.w3.org/2000/svg">
  <!-- ears -->
  <ellipse cx="36" cy="30" rx="10" ry="24" fill="white" stroke="#2a2a2a" stroke-width="2.2"/>
  <ellipse cx="36" cy="32" rx="5" ry="16" fill="#f5d5c5"/>
  <ellipse cx="60" cy="26" rx="10" ry="24" fill="white" stroke="#2a2a2a" stroke-width="2.2"/>
  <ellipse cx="60" cy="28" rx="5" ry="16" fill="#f5d5c5"/>
  <!-- peeking head/body -->
  <path d="M12 95 Q12 58 48 55 Q84 55 84 95" fill="white" stroke="#2a2a2a" stroke-width="2.5"/>
  <!-- left paw holding teddy -->
  <path d="M18 88 Q10 78 14 66" fill="none" stroke="white" stroke-width="9" stroke-linecap="round"/>
  <path d="M18 88 Q10 78 14 66" fill="none" stroke="#2a2a2a" stroke-width="2" stroke-linecap="round"/>
  <!-- right paw on ledge -->
  <ellipse cx="76" cy="94" rx="12" ry="7" fill="white" stroke="#2a2a2a" stroke-width="2"/>
 
  <!-- ── TEDDY BEAR ── -->
  <!-- teddy ears -->
  <circle cx="4" cy="52" r="7" fill="#c8956a" stroke="#8a6040" stroke-width="1.5"/>
  <circle cx="4" cy="52" r="4" fill="#e0b090"/>
  <circle cx="24" cy="50" r="7" fill="#c8956a" stroke="#8a6040" stroke-width="1.5"/>
  <circle cx="24" cy="50" r="4" fill="#e0b090"/>
  <!-- teddy head -->
  <circle cx="14" cy="62" r="14" fill="#c8956a" stroke="#8a6040" stroke-width="1.8"/>
  <!-- teddy snout -->
  <ellipse cx="14" cy="68" rx="7" ry="5" fill="#e0b090"/>
  <!-- teddy eyes -->
  <circle cx="9" cy="60" r="2.5" fill="#3a2010"/>
  <circle cx="19" cy="60" r="2.5" fill="#3a2010"/>
  <circle cx="10" cy="59" r="0.8" fill="white"/>
  <circle cx="20" cy="59" r="0.8" fill="white"/>
  <!-- teddy nose -->
  <ellipse cx="14" cy="66" rx="2" ry="1.5" fill="#8a5030"/>
  <!-- teddy mouth -->
  <path d="M11 68 Q14 71 17 68" fill="none" stroke="#8a5030" stroke-width="1.2" stroke-linecap="round"/>
  <!-- teddy body -->
  <ellipse cx="14" cy="86" rx="12" ry="14" fill="#c8956a" stroke="#8a6040" stroke-width="1.8"/>
  <!-- teddy tummy -->
  <ellipse cx="14" cy="88" rx="7" ry="9" fill="#e0b090"/>
  <!-- tiny bow on teddy -->
  <path d="M8 76 Q14 72 20 76" fill="none" stroke="#f06080" stroke-width="2" stroke-linecap="round"/>
  <circle cx="14" cy="76" r="2" fill="#f06080"/>
 
  <!-- bunny eyes -->
  <circle cx="36" cy="74" r="6" fill="#1a1a1a"/>
  <circle cx="58" cy="74" r="6" fill="#1a1a1a"/>
  <circle cx="38" cy="71" r="2" fill="white"/>
  <circle cx="60" cy="71" r="2" fill="white"/>
  <!-- bunny nose -->
  <ellipse cx="47" cy="82" rx="2.5" ry="1.8" fill="#e8a090"/>
  <path d="M44 84 Q47 87 50 84" fill="none" stroke="#c08070" stroke-width="1.2" stroke-linecap="round"/>
  <!-- cheeks -->
  <ellipse cx="32" cy="82" rx="7" ry="4" fill="#f9c5c5" opacity="0.5"/>
  <ellipse cx="62" cy="82" rx="7" ry="4" fill="#f9c5c5" opacity="0.5"/>
  <!-- sparkle -->
  <text x="72" y="64" font-size="10" fill="#f9c5c5">✦</text>
</svg>`;
 
// ── PLACE BUNNIES ─────────────────────────────────────
const placements = [
  { svg: bunny1, style: 'position:fixed;bottom:12px;left:12px;z-index:1;pointer-events:none;opacity:0.82;' },
  { svg: bunny2, style: 'position:fixed;bottom:8px;right:14px;z-index:1;pointer-events:none;opacity:0.82;' },
  { svg: bunny3, style: 'position:fixed;top:72px;right:10px;z-index:1;pointer-events:none;opacity:0.75;' },
  { svg: bunny4, style: 'position:fixed;top:72px;left:10px;z-index:1;pointer-events:none;opacity:0.78;' },
];
 
placements.forEach(({ svg, style }) => {
  const div = document.createElement('div');
  div.style.cssText = style;
  div.innerHTML = svg;
  document.body.appendChild(div);
});