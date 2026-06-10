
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