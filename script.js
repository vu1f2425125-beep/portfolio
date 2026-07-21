// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Terminal typing effect =====
const phrases = [
  'building things that load fast.',
  'designing interfaces people trust.',
  'shipping small, useful tools.',
  'turning rough ideas into software.'
];
const terminalEl = document.getElementById('terminalText');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduceMotion) {
  terminalEl.textContent = phrases[0];
} else {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeLoop() {
    const current = phrases[phraseIndex];

    if (!deleting) {
      charIndex++;
      terminalEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1800);
        return;
      }
    } else {
      charIndex--;
      terminalEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 55);
  }
  typeLoop();
}

// ===== Mobile menu toggle =====
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Scroll-spy navigation =====
const navLinks = Array.from(document.querySelectorAll('.nav-link'));
const navIndicator = document.getElementById('navIndicator');
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function moveIndicator(link) {
  if (!link || window.innerWidth <= 760) return;
  navIndicator.style.width = link.offsetWidth + 'px';
  navIndicator.style.transform = `translateX(${link.offsetLeft}px)`;
}

function setActive(id) {
  navLinks.forEach(link => {
    const match = link.getAttribute('href') === `#${id}`;
    link.classList.toggle('active', match);
    if (match) moveIndicator(link);
  });
}

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  },
  { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
);

sections.forEach(section => observer.observe(section));

window.addEventListener('load', () => {
  if (navLinks[0]) moveIndicator(navLinks[0]);
});
window.addEventListener('resize', () => {
  const active = document.querySelector('.nav-link.active') || navLinks[0];
  moveIndicator(active);
});

// ===== Project filter (optional data-tags on specimens) =====
// Specimens carry data-tags; not wired to visible UI controls by default,
// but ready if filter buttons are added later.

// ===== Contact form validation =====
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

const validators = {
  name: value => value.trim().length > 0 || 'Please enter your name.',
  email: value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) || 'Please enter a valid email.',
  message: value => value.trim().length >= 10 || 'Message should be at least 10 characters.'
};

function validateField(field) {
  const input = document.getElementById(field);
  const errorEl = document.getElementById(`${field}Error`);
  const result = validators[field](input.value);

  if (result === true) {
    input.classList.remove('invalid');
    errorEl.textContent = '';
    return true;
  } else {
    input.classList.add('invalid');
    errorEl.textContent = result;
    return false;
  }
}

['name', 'email', 'message'].forEach(field => {
  document.getElementById(field).addEventListener('blur', () => validateField(field));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const results = ['name', 'email', 'message'].map(validateField);
  const allValid = results.every(Boolean);

  if (!allValid) {
    status.textContent = 'Please fix the fields above.';
    status.style.color = '#A6462F';
    return;
  }

  // No backend wired up — this simulates a send.
  // Replace with a real fetch() call to your form endpoint or API.
  status.style.color = '';
  status.textContent = 'Sending…';

  setTimeout(() => {
    status.textContent = `Thanks — I'll get back to you soon.`;
    form.reset();
    document.querySelectorAll('.field-error').forEach(el => (el.textContent = ''));
  }, 700);
});
