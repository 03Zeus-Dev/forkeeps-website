/* ============================================================
   TAR1Q — FAN MESSAGES JAVASCRIPT (fan-messages.js)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  const form      = document.getElementById('fan-message-form');
  const success   = document.getElementById('fm-success');
  const btnAgain  = document.getElementById('btn-send-another');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('fm-name').value.trim();
    const country = document.getElementById('fm-country').value.trim();
    const message = document.getElementById('fm-message').value.trim();

    if (!name || !country || !message) {
      // Simple shake on empty required fields
      [document.getElementById('fm-name'), document.getElementById('fm-country'), document.getElementById('fm-message')]
        .forEach(el => {
          if (!el.value.trim()) {
            el.style.borderColor = '#ef4444';
            el.addEventListener('input', () => { el.style.borderColor = ''; }, { once: true });
          }
        });
      return;
    }

    // Simulate submission
    form.style.opacity = '0';
    form.style.transition = 'opacity 0.4s ease';
    setTimeout(() => {
      form.style.display = 'none';
      success.classList.add('visible');
    }, 400);
  });

  btnAgain?.addEventListener('click', () => {
    form.reset();
    form.style.display = '';
    setTimeout(() => { form.style.opacity = '1'; }, 10);
    success.classList.remove('visible');
  });

});