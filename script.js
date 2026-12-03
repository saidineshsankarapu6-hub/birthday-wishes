/* Mobile navigation toggle */
const navToggle = document.getElementById('navToggle');
const header = document.querySelector('.site-header');
navToggle?.addEventListener('click', () => {
  header.classList.toggle('nav-open');
});

/* IntersectionObserver for fade‑in animations */
const observerOptions = {
  threshold: 0.1
};

const fadeInObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
  fadeInObserver.observe(el);
});

/* Set current year in footer */
document.getElementById('year').textContent = new Date().getFullYear();

/* Smooth scroll for internal links (fallback for older browsers) */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});