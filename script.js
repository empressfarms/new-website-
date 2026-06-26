/* ============================================================
   EMPRESS FARMS — script.js
   ============================================================ */

(function () {
  'use strict';

  // ——————————————————————————————
  // NAVBAR: transparent → solid on scroll
  // ——————————————————————————————
  const nav = document.getElementById('nav');

  function updateNav() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  // ——————————————————————————————
  // MOBILE HAMBURGER MENU
  // ——————————————————————————————
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    // Prevent body scroll when menu is open
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // ——————————————————————————————
  // PRODUCT TABS
  // ——————————————————————————————
  const tabBtns    = document.querySelectorAll('.tab-btn');
  const tabPanels  = document.querySelectorAll('.tab-content');

  function activateTab(targetId) {
    tabBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === targetId);
    });
    tabPanels.forEach(panel => {
      const isActive = panel.id === 'tab-' + targetId;
      panel.classList.toggle('active', isActive);
      // Re-trigger reveal animations for newly shown tab
      if (isActive) {
        panel.querySelectorAll('.reveal').forEach(el => {
          el.classList.remove('visible');
          // Force reflow so transition restarts
          void el.offsetWidth;
          el.classList.add('visible');
        });
      }
    });
  }

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Expose switchTab for footer links
  window.switchTab = activateTab;

  // ——————————————————————————————
  // SMOOTH ANCHOR SCROLL
  // ——————————————————————————————
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#' || href === '#!') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = nav.offsetHeight + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // ——————————————————————————————
  // SCROLL REVEAL
  // ——————————————————————————————
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -36px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers
    revealEls.forEach(el => el.classList.add('visible'));
  }

  // ——————————————————————————————
  // ACTIVE NAV LINK ON SCROLL
  // ——————————————————————————————
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  function highlightNav() {
    const scrollY = window.scrollY;
    let current = '';

    sections.forEach(section => {
      const top = section.offsetTop - nav.offsetHeight - 60;
      if (scrollY >= top) current = section.id;
    });

    navAnchors.forEach(a => {
      const href = a.getAttribute('href').replace('#', '');
      a.classList.toggle('active-nav', href === current);
    });
  }

  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav();

})();
