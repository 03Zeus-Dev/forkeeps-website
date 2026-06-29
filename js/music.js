/* ============================================================
   TAR1Q — MUSIC PAGE JAVASCRIPT (music.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── Tracklist toggle ───────────────────────────────────────
  document.querySelectorAll('.tracklist-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId   = btn.dataset.target;
      const body       = document.getElementById(targetId);
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const label      = btn.querySelector('.toggle-label');
      const icon       = btn.querySelector('svg');

      if (isExpanded) {
        body.classList.add('collapsed');
        btn.setAttribute('aria-expanded', 'false');
        if (label) label.textContent = 'Show tracks';
      } else {
        body.classList.remove('collapsed');
        btn.setAttribute('aria-expanded', 'true');
        if (label) label.textContent = 'Hide tracks';
      }
    });
  });

  // ── Filter tabs ────────────────────────────────────────────
  const tabs        = document.querySelectorAll('.filter-tab');
  const albumsSection  = document.getElementById('section-albums');
  const singlesSection = document.getElementById('section-singles');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.dataset.filter;

      if (filter === 'all') {
        albumsSection.style.display  = '';
        singlesSection.style.display = '';
      } else if (filter === 'albums') {
        albumsSection.style.display  = '';
        singlesSection.style.display = 'none';
      } else if (filter === 'singles') {
        albumsSection.style.display  = 'none';
        singlesSection.style.display = '';
        singlesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});