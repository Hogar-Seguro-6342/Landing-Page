(() => {
  const toggle = document.querySelector('.nav__toggle');
  const nav = document.getElementById('menu-principal');

  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Cerrar' : 'Menú';
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  const faq = document.getElementById('faq-inicio');

  if (faq) {
    const input = faq.querySelector('input[type="search"]');
    const items = Array.from(faq.querySelectorAll('.faq__item'));
    const empty = faq.querySelector('.faq__empty');

    if (input && items.length && empty) {
      input.addEventListener('input', () => {
        const query = input.value.trim().toLowerCase();
        let visible = 0;

        items.forEach((item) => {
          const matches = !query || item.textContent.toLowerCase().includes(query);
          item.hidden = !matches;
          if (matches) visible += 1;
        });

        empty.hidden = visible !== 0;
      });
    }
  }
})();
