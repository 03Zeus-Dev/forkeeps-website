/* ============================================================
   TAR1Q — HOME PAGE JAVASCRIPT (home.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Hero image parallax on scroll ──────────────────────────
  const heroImg = document.querySelector('.hero-img-placeholder img');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroImg.style.transform = `translateY(${scrolled * 0.25}px)`;
      }
    }, { passive: true });
  }

  // ── Song card hover: show number → play ────────────────────
  document.querySelectorAll('.song-card').forEach(card => {
    const num = card.querySelector('.song-number');
    const btn = card.querySelector('.song-play-btn');
    if (!num || !btn) return;

    card.addEventListener('mouseenter', () => {
      num.style.opacity = '0';
    });
    card.addEventListener('mouseleave', () => {
      num.style.opacity = '1';
    });
  });

  // ── Vinyl pause on reduced motion ──────────────────────────
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const vinyl = document.querySelector('.matcher-vinyl');
    if (vinyl) vinyl.style.animation = 'none';
  }

});