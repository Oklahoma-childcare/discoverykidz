(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#mobile-menu');
  if (toggle && nav) {
    const close = () => { nav.hidden = true; toggle.setAttribute('aria-expanded', 'false'); toggle.setAttribute('aria-label', 'Open navigation'); document.body.classList.remove('nav-open'); };
    const open = () => { nav.hidden = false; toggle.setAttribute('aria-expanded', 'true'); toggle.setAttribute('aria-label', 'Close navigation'); document.body.classList.add('nav-open'); };
    toggle.addEventListener('click', () => nav.hidden ? open() : close());
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
    window.matchMedia('(min-width: 1051px)').addEventListener('change', event => { if (event.matches) close(); });
  }
})();
