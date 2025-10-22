// toggle mobile nav menu + accessibility and outside-click close
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav');
  const mobileMenu = document.querySelector('.nav-menu-mobile');

  if (!toggle || !nav || !mobileMenu) return;

  const setOpen = (open) => {
    nav.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  };

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!nav.classList.contains('nav-open'));
  });

  // close on outside click
  document.addEventListener('click', (e) => {
    if (!nav.classList.contains('nav-open')) return;
    if (!nav.contains(e.target)) setOpen(false);
  });

  // close on ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  // close when a link inside menu is clicked
  mobileMenu.addEventListener('click', (e) => {
    const tag = e.target.tagName.toUpperCase();
    if (tag === 'A' || (tag === 'BUTTON')) setOpen(false);
  });
});