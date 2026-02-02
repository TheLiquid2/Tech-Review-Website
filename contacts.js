document.addEventListener('DOMContentLoaded', () => {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('contact-status');
  const API    = 'http://localhost:5000/api/contact';

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const btnHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending…';
    const payload = {
      name:    form.name.value.trim(),
      email:   form.email.value.trim(),
      message: form.message.value.trim()
    };

    try {
      const res = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Failed to send');
      status.innerHTML =
        `<div class="alert alert-success mt-3">
           <i class="fas fa-check-circle me-2"></i>${data.message}
         </div>`;
      form.reset();
    } catch (err) {
      status.innerHTML =
        `<div class="alert alert-danger mt-3">
           <i class="fas fa-exclamation-circle me-2"></i>${err.message}
         </div>`;
    } finally {
      btn.disabled = false;
      btn.innerHTML = btnHTML;
      setTimeout(() => (status.innerHTML = ''), 4000);
    }
  });
});