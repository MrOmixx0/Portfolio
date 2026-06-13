// ============================================
//  MOUAD PORTFOLIO — MAIN JS
// ============================================

// --- NAV: scroll border + burger ---
const nav    = document.getElementById('nav');
const burger = document.getElementById('burger');
const links  = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

burger.addEventListener('click', () => {
  links.classList.toggle('open');
});

// Close mobile menu on link click
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => links.classList.remove('open'));
});

// --- REVEAL ON SCROLL ---
const revealEls = document.querySelectorAll(
  '.section-label, .section h2, .about-grid, .projects-grid, .skills-grid, .blog-card, .project-card, .contact-container, .stat'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// --- CONTACT FORM ---
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sent ✓';
    btn.disabled = true;
    btn.style.opacity = '0.6';
    // TODO: wire to Formspree, EmailJS, or your backend
    setTimeout(() => {
      btn.textContent = 'Send message';
      btn.disabled = false;
      btn.style.opacity = '1';
      form.reset();
    }, 3000);
  });
}

// --- ACTIVE NAV LINK ---
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--text)' : '';
  });
});
