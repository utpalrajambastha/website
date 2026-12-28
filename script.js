const menuButton = document.querySelector('#menu-icon');
const navbar = document.querySelector('#navbar');
const header = document.querySelector('.header');
const navLinks = document.querySelectorAll('.navbar a');
const sections = document.querySelectorAll('main section[id]');

function closeMenu() {
  navbar.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  menuButton.innerHTML = '<i class="bx bx-menu"></i>';
}

menuButton.addEventListener('click', () => {
  const isOpen = navbar.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.innerHTML = isOpen ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
});

navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!navbar.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
});

function updateScrollState() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 24);
  let current = 'home';
  sections.forEach(section => {
    if (y >= section.offsetTop - 170) current = section.id;
  });
  navLinks.forEach(link => {
    const active = link.getAttribute('href') === `#${current}`;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateScrollState, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth > 760) closeMenu();
  updateScrollState();
});
window.addEventListener('load', updateScrollState);

const revealItems = document.querySelectorAll('.section-heading, .about-lead, .about-note, .info-card, .timeline-item, .project-card, .education-card, .cert-list a, .leadership-card, .contact-box');
revealItems.forEach(item => item.classList.add('reveal'));
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('visible'));
}

document.querySelector('#year').textContent = new Date().getFullYear();
updateScrollState();
