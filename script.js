// ===== Mobile nav toggle =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

// Close the mobile menu when a link is tapped
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Booking form =====
const form = document.getElementById('bookForm');
const message = document.getElementById('formMessage');

// Prevent picking a date in the past
const dateInput = document.getElementById('date');
if (dateInput) {
  dateInput.min = new Date().toISOString().split('T')[0];
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  message.className = 'form-message';

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const service = form.service.value;
  const date = form.date.value;

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailValid || !service || !date) {
    message.textContent = 'Please fill in your name, a valid email, a service, and a date.';
    message.classList.add('error');
    return;
  }

  const friendlyDate = new Date(date + 'T00:00:00').toLocaleDateString(undefined, {
    weekday: 'long', month: 'long', day: 'numeric',
  });

  message.textContent = `Thanks, ${name.split(' ')[0]}! Your ${service} request for ${friendlyDate} is in — we'll confirm by email shortly. ☀️`;
  message.classList.add('success');
  form.reset();
});

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => observer.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('visible'));
}

// ===== Shrink nav on scroll =====
const header = document.querySelector('.site-header');
window.addEventListener('scroll', () => {
  header.style.top = window.scrollY > 40 ? '8px' : '16px';
}, { passive: true });

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
