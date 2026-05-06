// Mobile menu
const menuOpen = document.getElementById('menuOpen');
const menuClose = document.getElementById('menuClose');
const mobileMenu = document.getElementById('mobileMenu');

if (menuOpen) menuOpen.addEventListener('click', () => mobileMenu.classList.add('open'));
if (menuClose) menuClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// FAQ accordion
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Form handler (placeholder — wire up to Netlify Forms or backend later)
function handleSubmit(form) {
  const msg = document.getElementById('formMsg');
  msg.style.display = 'block';
  form.querySelector('button[type="submit"]').disabled = true;
  setTimeout(() => {
    form.reset();
    form.querySelector('button[type="submit"]').disabled = false;
  }, 1200);
  // For real submission, swap to a fetch() call to your form endpoint or
  // add `data-netlify="true"` and a hidden form-name input on the <form>.
}

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Header subtle shadow on scroll
const header = document.querySelector('.header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (y > 8 && lastY <= 8) header.style.boxShadow = '0 4px 24px rgba(15,26,44,0.08)';
  else if (y <= 8 && lastY > 8) header.style.boxShadow = 'var(--shadow-sm)';
  lastY = y;
}, { passive: true });
