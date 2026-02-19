// ===== App Logic: Navigation, Scroll Tracking =====
document.addEventListener('DOMContentLoaded', () => {
  // Inject chapters
  const container = document.getElementById('chapters');
  if (container && typeof CHAPTERS !== 'undefined') {
    container.innerHTML = CHAPTERS.map(ch => ch.html).join('');
  }

  // Re-trigger hash navigation now that content exists
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }

  // Scroll tracking for nav
  const nav = document.getElementById('top-nav');
  const sideLinks = document.querySelectorAll('#chapter-nav a:not(.nav-era)');
  const topLinks = document.querySelectorAll('#top-nav .nav-links a');
  // Query chapters AFTER injection
  const chapters = document.querySelectorAll('.chapter');

  // Handle nav clicks — smooth scroll to target
  function handleNavClick(e) {
    const href = e.currentTarget.getAttribute('href');
    if (href && href.startsWith('#')) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        history.pushState(null, '', href);
      }
    }
  }

  sideLinks.forEach(link => link.addEventListener('click', handleNavClick));
  topLinks.forEach(link => link.addEventListener('click', handleNavClick));

  // Scroll listener for active tracking and nav shadow
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) nav?.classList.add('scrolled');
    else nav?.classList.remove('scrolled');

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

    topLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });
});
