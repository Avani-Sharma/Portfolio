// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));

// Rotating role text
const roles = ["Data Engineer.", "Data Analyst."];
let roleIndex = 0;
const roleEl = document.getElementById('role');
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleEl.style.opacity = 0;
  setTimeout(() => {
    roleEl.textContent = roles[roleIndex];
    roleEl.style.opacity = 1;
  }, 300);
}, 2200);

// Scroll spy for nav
const sections = ['home', 'about', 'projects', 'certifications', 'contact'].map(id => document.getElementById(id));
const navAnchors = document.querySelectorAll('[data-nav]');
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('active', a.dataset.nav === entry.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(sec => sec && spyObserver.observe(sec));

// Reveal on scroll
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Back to top button
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('show', window.scrollY > 500);
});
backToTop.addEventListener('click', () => {
  document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
});

// Certificate modal
const certModal = document.getElementById('certModal');
const certBody = document.getElementById('certBody');
const certTitle = document.getElementById('certTitle');

function openCert(card){
  const src = card.dataset.cert;
  certTitle.textContent = card.dataset.title;
  certBody.innerHTML = src.toLowerCase().endsWith('.pdf')
    ? `<iframe src="${src}"></iframe>`
    : `<img src="${src}" alt="${card.dataset.title}">`;
  certModal.classList.add('open');
  certModal.setAttribute('aria-hidden', 'false');
}
function closeCert(){
  certModal.classList.remove('open');
  certModal.setAttribute('aria-hidden', 'true');
  certBody.innerHTML = '';
}
document.querySelectorAll('.cert-card').forEach(card => {
  card.addEventListener('click', () => openCert(card));
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCert(card); }
  });
});
document.getElementById('certClose').addEventListener('click', closeCert);
certModal.addEventListener('click', e => { if (e.target === certModal) closeCert(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCert(); });

// Project card tap (mobile) + View All
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    document.querySelectorAll('.project-card.active').forEach(c => { if (c !== card) c.classList.remove('active'); });
    card.classList.toggle('active');
  });
});

const projectsGrid = document.getElementById('projectsGrid');
const viewAllBtn = document.getElementById('viewAllBtn');
const viewAllLabel = document.getElementById('viewAllLabel');
viewAllBtn.addEventListener('click', () => {
  const open = projectsGrid.classList.toggle('show-all');
  viewAllBtn.classList.toggle('open', open);
  viewAllLabel.textContent = open ? 'Show Less' : 'View All';
});

// Certifications View All
const certGrid = document.getElementById('certGrid');
const certViewAllBtn = document.getElementById('certViewAllBtn');
const certViewAllLabel = document.getElementById('certViewAllLabel');
certViewAllBtn.addEventListener('click', () => {
  const open = certGrid.classList.toggle('show-all');
  certViewAllBtn.classList.toggle('open', open);
  certViewAllLabel.textContent = open ? 'Show Less' : 'View All';
});

// Contact form
const form = document.getElementById('contactForm');
const sendStatus = document.getElementById('sendStatus');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  sendStatus.textContent = "Thanks! Your message has been noted.";
  form.reset();
  setTimeout(() => sendStatus.textContent = "", 3500);
});