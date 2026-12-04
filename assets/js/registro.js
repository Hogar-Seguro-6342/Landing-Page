(() => {
  const form = document.getElementById('registro-form');
  if (!form) return;

  const status = document.getElementById('registro-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    form.reset();
    status.hidden = false;
    status.focus();
  });
})();
