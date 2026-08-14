// Schone URL: /index.html → /
if (window.location.pathname === '/index.html') {
  window.history.replaceState(null, '', '/');
}

// Logo component: laad op elke pagina hetzelfde TREmora-logo (symbool + tekst)
(function loadLogo() {
  const logoLink = document.querySelector('.logo-link');
  if (!logoLink) return;
  fetch('/components/logo.html')
    .then(function(r) { return r.ok ? r.text() : Promise.reject(new Error('Logo niet gevonden')); })
    .then(function(html) {
      logoLink.innerHTML = html.trim();
    })
    .catch(function() { /* behoud bestaande inhoud bij fout */ });
})();

// Footer component: laad op elke pagina dezelfde footer (van de homepage)
(function loadFooter() {
  const container = document.getElementById('footer-container');
  if (!container) return;
  fetch('/components/footer.html')
    .then(function(r) { return r.ok ? r.text() : Promise.reject(new Error('Footer niet gevonden')); })
    .then(function(html) {
      container.innerHTML = html.trim();
    })
    .catch(function() {
      container.innerHTML = '<footer class="footer"><div class="footer-container"><p>© 2026 TREmora</p></div></footer>';
    });
})();

// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navDropdown = document.getElementById('nav-dropdown');
  const header = document.querySelector('.header');

  function closeMenu() {
    if (navDropdown) {
      navDropdown.classList.remove('active');
      if (hamburger) {
        hamburger.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
      document.body.style.overflow = '';
    }
  }

  if (hamburger && navDropdown) {
    hamburger.addEventListener('click', function() {
      const isOpen = navDropdown.classList.toggle('active');
      hamburger.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Sluit menu bij klik op een link of CTA in het dropdown (mobile UX)
    navDropdown.querySelectorAll('a').forEach(function(link) {
      link.addEventListener('click', closeMenu);
    });
  }

  // Active status: markeer huidige pagina in navigatie (paden zonder .html)
  function normalizePath(pathname) {
    if (pathname === '/index.html') return '/';
    var p = pathname.replace(/\/$/, '') || '/';
    return p;
  }
  const navLinks = document.querySelectorAll('.nav-links a[href]');
  const currentNorm = normalizePath(window.location.pathname);
  navLinks.forEach(function(link) {
    const raw = link.getAttribute('href') || '';
    if (raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('http')) return;
    var u;
    try {
      u = new URL(raw, window.location.origin);
    } catch (e) { return; }
    if (normalizePath(u.pathname) === currentNorm) {
      link.classList.add('is-active');
    }
  });

  // Header shadow on scroll
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // FAQ Accordion (klik en toetsenbord)
  const faqItems = document.querySelectorAll('.faq-item');
  function toggleFaqItem(targetItem) {
    const isActive = targetItem.classList.contains('active');
    faqItems.forEach(faq => faq.classList.remove('active'));
    if (!isActive) targetItem.classList.add('active');
  }
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.setAttribute('role', 'button');
      question.setAttribute('tabindex', '0');
      question.addEventListener('click', function() { toggleFaqItem(item); });
      question.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFaqItem(item);
        }
      });
    }
  });
});
