// ===== App Logic: Navigation, Scroll Tracking =====
document.addEventListener('DOMContentLoaded', () => {
  // Inject chapters
  const container = document.getElementById('chapters');
  if (container && typeof CHAPTERS !== 'undefined') {
    container.innerHTML = CHAPTERS.map(ch => ch.html).join('');
  }

  // Scroll tracking for nav
  const nav = document.getElementById('top-nav');
  const sideLinks = document.querySelectorAll('#chapter-nav a:not(.nav-era)');
  const chapters = document.querySelectorAll('.chapter');

  window.addEventListener('scroll', () => {
    // Nav shadow
    if (window.scrollY > 20) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');

    // Active chapter tracking
    let current = '';
    chapters.forEach(ch => {
      const top = ch.offsetTop - 120;
      if (window.scrollY >= top) current = ch.id;
    });

    sideLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
});
