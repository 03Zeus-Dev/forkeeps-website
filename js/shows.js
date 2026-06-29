/* ============================================================
   TAR1Q — SHOWS PAGE JAVASCRIPT (shows.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form    = document.getElementById('notify-form');
  const success = document.getElementById('notify-success');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('notify-email').value.trim();
    if (!email) return;

    // Simulate submission — replace with real backend later
    form.style.opacity = '0';
    form.style.transition = 'opacity 0.3s ease';
    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('visible');
    }, 300);
  });

});