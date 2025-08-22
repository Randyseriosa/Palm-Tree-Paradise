document.addEventListener('DOMContentLoaded', function() {
    // Parallax effect for hero banner
    const heroBanner = document.querySelector('.hero-banner');
    if (heroBanner) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            heroBanner.style.transform = `translate3d(0, ${rate}px, 0)`;
        });
    }

// Smooth scroll for "Discover More" with fixed navbar offset
(function () {
  const root = document.documentElement;
  const getNavHeight = () =>
    parseInt(getComputedStyle(root).getPropertyValue('--navbar-height')) || 72;

  const indicator = document.querySelector('.scroll-indicator[href^="#"]');
  if (!indicator) return;

  indicator.addEventListener('click', (e) => {
    const hash = indicator.getAttribute('href');
    const target = document.querySelector(hash);
    if (!target) return;

    e.preventDefault();

    const rect = target.getBoundingClientRect();
    const absoluteTop = window.pageYOffset + rect.top;
    const offsetTop = absoluteTop - getNavHeight();

    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  });
})();


    // Hero content animation on load
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        // Add a slight delay to ensure the page is fully loaded
        setTimeout(() => {
            heroContent.style.opacity = '1';
        }, 100);
    }
});

(function () {
  const NAV_HEIGHT = parseInt(
    getComputedStyle(document.documentElement).getPropertyValue('--navbar-height')
  ) || 72;

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;

      e.preventDefault();
      const rect = target.getBoundingClientRect();
      const absoluteTop = window.pageYOffset + rect.top;
      window.scrollTo({ top: absoluteTop - NAV_HEIGHT, behavior: 'smooth' });
    });
  });
})();
