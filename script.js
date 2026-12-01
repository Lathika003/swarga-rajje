const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const backToTop = document.querySelector('.back-to-top');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  nav.classList.toggle('open', !isOpen);
});

nav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.classList.remove('open');
    menuButton.focus();
  }
});

const updateBackToTop = () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 420);
};
window.addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();

// Reveal content as it enters the viewport, while keeping the first screen immediate.
const revealItems = document.querySelectorAll(
  '.intro > *, .experience-card, .amenities-heading, .amenity-card, .amenities-note, .stay-content > *, .gallery-heading, .gallery-item, .quote-section > *, .visit-copy > *, .map-card, .site-footer > *'
);

revealItems.forEach((item, index) => {
  item.classList.add('reveal-on-scroll');
  item.style.setProperty('--reveal-order', index % 5);
});

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}
