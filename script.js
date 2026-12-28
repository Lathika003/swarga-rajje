const header = document.querySelector('#site-header');
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
const backToTop = document.querySelector('.back-to-top');

// Mobile navigation
const setMenuOpen = (isOpen) => {
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', isOpen);
};

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setMenuOpen(!isOpen);
});

nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

// Sticky header state & back-to-top button
const updateScrollUI = () => {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 24);
  backToTop.classList.toggle('is-visible', y > 480);
};

window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('pageshow', updateScrollUI);

// Calm viewport reveal
const revealItems = document.querySelectorAll('.reveal');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px 60px 0px' });

  revealItems.forEach((el) => observer.observe(el));
}

// Gallery lightbox
const galleryItems = Array.from(document.querySelectorAll('#gallery-grid .gallery-item'));
const lightbox = document.querySelector('#lightbox');
const lightboxImg = new Image();
const lightboxCaption = document.querySelector('#lightbox-caption');
const btnClose = lightbox.querySelector('.lightbox-close');
const btnPrev = lightbox.querySelector('.lightbox-prev');
const btnNext = lightbox.querySelector('.lightbox-next');

let currentIndex = 0;

const showSlide = (index) => {
  currentIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentIndex];
  const img = item.querySelector('img');
  lightboxImg.src = item.href;
  lightboxImg.alt = img.alt;
  if (!lightboxImg.isConnected) lightboxCaption.before(lightboxImg);
  lightboxCaption.textContent = item.dataset.caption || img.alt;
};

const openLightbox = (index) => {
  showSlide(index);
  lightbox.showModal();
  document.body.style.overflow = 'hidden';
};

const closeLightbox = () => {
  lightbox.close();
};

// Keep full-size links usable without a dialog and for opening in a new tab.
if (typeof lightbox.showModal === 'function') {
  galleryItems.forEach((item, index) => {
    item.setAttribute('aria-haspopup', 'dialog');
    item.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      openLightbox(index);
    });
  });
}

btnClose.addEventListener('click', closeLightbox);
btnPrev.addEventListener('click', () => showSlide(currentIndex - 1));
btnNext.addEventListener('click', () => showSlide(currentIndex + 1));

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

lightbox.addEventListener('close', () => {
  document.body.style.overflow = '';
  galleryItems[currentIndex]?.focus();
});

document.addEventListener('keydown', (event) => {
  if (!lightbox.open) return;
  if (event.key === 'ArrowLeft') showSlide(currentIndex - 1);
  if (event.key === 'ArrowRight') showSlide(currentIndex + 1);
});
