// ===== App Logic: Multi-Page Navigation =====

const CHAPTER_META = [
  { id: 'ch1', num: 1, title: 'Intellectual Foundations', era: 'Prelude', eraRange: '1840s–1940s' },
  { id: 'ch2', num: 2, title: 'The Dawn of AI', era: 'Birth of AI (1950s–60s)', eraRange: '1950–1956' },
  { id: 'ch3', num: 3, title: 'Symbolic AI & Early Programs', era: 'Birth of AI (1950s–60s)', eraRange: '1956–1974' },
  { id: 'ch4', num: 4, title: 'The First AI Winter', era: 'Setbacks (1970s–80s)', eraRange: '1974–1980' },
  { id: 'ch5', num: 5, title: 'Expert Systems & the AI Boom', era: 'Setbacks (1970s–80s)', eraRange: '1980–1988' },
  { id: 'ch6', num: 6, title: 'The Second AI Winter', era: 'Setbacks (1970s–80s)', eraRange: '1988–1993' },
  { id: 'ch7', num: 7, title: 'Statistical ML & the Silicon Foundation', era: 'Quiet Revolution (1990s–2000s)', eraRange: '1993–2010' },
  { id: 'ch8', num: 8, title: 'The Deep Learning Revolution', era: 'Deep Learning (2006–2017)', eraRange: '2012–2017' },
  { id: 'ch9', num: 9, title: 'Transformers & NLP', era: 'Deep Learning (2006–2017)', eraRange: '2017–2020' },
  { id: 'ch10', num: 10, title: 'The Age of Large Models', era: 'Modern Era (2018–2025)', eraRange: '2020–2025' },
  { id: 'ch11', num: 11, title: 'The Semiconductor Revolution', era: 'The Semiconductor Story', eraRange: '1947–1985' },
  { id: 'ch12', num: 12, title: 'Silicon Meets Intelligence', era: 'The Semiconductor Story', eraRange: '1985–2025' },
];

// Build sidebar navigation dynamically
function buildSidebar() {
  const nav = document.getElementById('chapter-nav');
  if (!nav) return;

  const currentHash = window.location.hash.replace('#', '');
  let html = '';
  let lastEra = '';

  for (const ch of CHAPTER_META) {
    if (ch.era !== lastEra) {
      html += `<div class="nav-era">${ch.era}</div>`;
      lastEra = ch.era;
    }
    const activeClass = ch.id === currentHash ? ' class="active"' : '';
    html += `<a href="chapter.html#${ch.id}"${activeClass}>${ch.num}. ${ch.title}</a>`;
  }

  nav.innerHTML = html;
}

// Render a chapter's content
function renderChapter(chapterId) {
  const container = document.getElementById('chapter-content');
  if (!container || typeof CHAPTERS === 'undefined') return;

  const chapter = CHAPTERS.find(ch => ch.id === chapterId);
  if (!chapter) {
    container.innerHTML = '<div style="text-align:center;padding:4rem 2rem;"><h2>Chapter not found</h2><p><a href="index.html">Return to homepage</a></p></div>';
    return;
  }

  container.innerHTML = chapter.html;

  // Update page title
  const meta = CHAPTER_META.find(m => m.id === chapterId);
  if (meta) {
    document.title = `Chapter ${meta.num}: ${meta.title} — AI History`;
  }

  // Build pagination
  buildPagination(chapterId);

  // Scroll to top
  window.scrollTo(0, 0);
}

// Build prev/next navigation
function buildPagination(chapterId) {
  const pagination = document.getElementById('chapter-pagination');
  if (!pagination) return;

  const idx = CHAPTER_META.findIndex(m => m.id === chapterId);
  const prev = idx > 0 ? CHAPTER_META[idx - 1] : null;
  const next = idx < CHAPTER_META.length - 1 ? CHAPTER_META[idx + 1] : null;

  let html = '<div class="pagination">';
  if (prev) {
    html += `<a href="chapter.html#${prev.id}" class="pagination-link prev">
      <span class="pagination-label">&larr; Previous</span>
      <span class="pagination-title">${prev.num}. ${prev.title}</span>
    </a>`;
  } else {
    html += '<div></div>';
  }
  if (next) {
    html += `<a href="chapter.html#${next.id}" class="pagination-link next">
      <span class="pagination-label">Next &rarr;</span>
      <span class="pagination-title">${next.num}. ${next.title}</span>
    </a>`;
  } else {
    html += '<div></div>';
  }
  html += '</div>';
  pagination.innerHTML = html;
}

// Toggle sidebar visibility
function toggleSidebar() {
  const nav = document.getElementById('chapter-nav');
  const content = document.getElementById('content');
  if (!nav) return;

  // On narrow screens, toggle the 'visible' class
  if (window.innerWidth <= 1100) {
    nav.classList.toggle('visible');
  } else {
    // On wide screens, toggle hidden
    nav.classList.toggle('hidden');
    if (content) content.classList.toggle('expanded');
  }
}

// Handle hash changes on chapter page
function handleHashChange() {
  const hash = window.location.hash.replace('#', '');
  if (hash && hash.startsWith('ch')) {
    renderChapter(hash);
    buildSidebar();
  }
}

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;

  if (page === 'chapter') {
    // Chapter viewer page
    buildSidebar();

    const hash = window.location.hash.replace('#', '');
    if (hash) {
      renderChapter(hash);
    } else {
      // Default to chapter 1
      window.location.hash = '#ch1';
      renderChapter('ch1');
    }

    // Listen for hash changes (sidebar navigation, prev/next, browser back/forward)
    window.addEventListener('hashchange', handleHashChange);

    // Close sidebar on mobile when clicking a sidebar link
    document.getElementById('chapter-nav')?.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && window.innerWidth <= 1100) {
        document.getElementById('chapter-nav')?.classList.remove('visible');
      }
    });

    // Top nav scroll shadow
    const nav = document.getElementById('top-nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) nav?.classList.add('scrolled');
      else nav?.classList.remove('scrolled');
    });

  } else if (page === 'home') {
    // Homepage — just handle nav shadow
    const nav = document.getElementById('top-nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) nav?.classList.add('scrolled');
      else nav?.classList.remove('scrolled');
    });
  }
});
