// Shared mobile navigation behavior. Resume links use their own page-relative href.
document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navbar = document.querySelector('.navbar');
  if (!hamburger || !navbar) return;

  const closeMenu = () => {
    navbar.classList.remove('active');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = !navbar.classList.contains('active');
    navbar.classList.toggle('active', isOpen);
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  document.addEventListener('click', (event) => {
    if (navbar.classList.contains('active') && !navbar.contains(event.target) && !hamburger.contains(event.target)) {
      closeMenu();
    }
  });

  navbar.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
});
