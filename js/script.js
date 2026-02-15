/**
 * CELO Restaurant - Premium Turkish Grill
 * Vanilla JavaScript - No frameworks
 */

(function () {
  'use strict';

  // ========== NAVBAR SCROLL ==========
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      if (window.scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ========== MOBILE MENU ==========
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('mobile-open');
      menuToggle.setAttribute('aria-expanded', navLinks.classList.contains('mobile-open'));
    });
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => navLinks.classList.remove('mobile-open'));
    });
  }

  // ========== LANGUAGE SWITCHER ==========
  const langSwitcher = document.querySelector('.lang-switcher');
  const STORAGE_KEY = 'celo-lang';
  const DEFAULT_LANG = 'tr';

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) || document.documentElement.lang || DEFAULT_LANG;
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-tr]').forEach(el => {
      const tr = el.getAttribute('data-lang-tr');
      const en = el.getAttribute('data-lang-en');
      if (lang === 'en' && en) el.textContent = en;
      else if (tr) el.textContent = tr;
    });
    document.querySelectorAll('.lang-switcher button').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  }

  if (langSwitcher) {
    langSwitcher.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang')));
      if (btn.getAttribute('data-lang') === getLang()) btn.classList.add('active');
    });
    setLang(getLang());
  }

  // ========== REVIEWS SLIDER ==========
  const reviewCards = document.querySelectorAll('.review-card');
  const sliderDots = document.querySelector('.slider-dots');
  if (reviewCards.length > 0) {
    let currentReview = 0;
    const total = reviewCards.length;

    function showReview(index) {
      currentReview = (index + total) % total;
      reviewCards.forEach((card, i) => card.classList.toggle('active', i === currentReview));
      const dots = document.querySelectorAll('.slider-dots button');
      dots.forEach((dot, i) => dot.classList.toggle('active', i === currentReview));
    }

    if (sliderDots) {
      reviewCards.forEach((_, i) => {
        const btn = document.createElement('button');
        btn.setAttribute('aria-label', 'Review ' + (i + 1));
        btn.addEventListener('click', () => showReview(i));
        sliderDots.appendChild(btn);
      });
      showReview(0);
      setInterval(() => showReview(currentReview + 1), 5000);
    }
  }

  // ========== SCROLL REVEAL ==========
  if ('IntersectionObserver' in window) {
    const revealEls = document.querySelectorAll('.section-title, .philosophy-grid, .dishes-grid, .reviews-slider, .gallery-grid, .cta-reservation .container');
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) {
      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  // ========== SMOOTH SCROLL (anchor links) ==========
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      anchor.addEventListener('click', e => {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });

  // ========== LAZY LOADING IMAGES ==========
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        const src = img.getAttribute('data-src');
        if (src) {
          img.src = src;
          img.removeAttribute('data-src');
          img.classList.add('loaded');
        }
        observer.unobserve(img);
      });
    }, { rootMargin: '50px' });
    lazyImages.forEach(img => imageObserver.observe(img));
  } else {
    document.querySelectorAll('img[data-src]').forEach(img => {
      img.src = img.getAttribute('data-src') || '';
      img.removeAttribute('data-src');
      img.classList.add('loaded');
    });
  }

  // ========== RESERVATION FORM ==========
  const reservationForm = document.querySelector('.contact-form');
  if (reservationForm) {
    reservationForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = this.querySelector('button[type="submit"]');
      if (btn) {
        var originalText = btn.textContent;
        btn.textContent = document.documentElement.lang === 'en' ? 'Sent! We will contact you.' : 'Gönderildi! Sizinle iletişime geçeceğiz.';
        btn.disabled = true;
        setTimeout(function () { btn.textContent = originalText; btn.disabled = false; }, 3000);
      }
    });
  }

  // ========== MENU PAGE - Category filter ==========
  const menuCategories = document.querySelector('.menu-categories');
  const menuSections = document.querySelectorAll('.menu-section[data-category]');
  if (menuCategories && menuSections.length > 0) {
    menuCategories.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-category');
        menuCategories.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        menuSections.forEach(section => {
          const show = cat === 'all' || section.getAttribute('data-category') === cat;
          section.style.display = show ? 'block' : 'none';
        });
      });
    });
  }
})();
