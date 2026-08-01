/* ============================================
   LIZKOT PLACE — main.js
   1. Navbar scroll behavior
   2. Mobile menu toggle
   3. Hero product slider
   4. Featured product slider
   5. Scroll animations (Intersection Observer)
   6. Projects drag-to-scroll
   7. Newsletter form validation
   8. Smooth scroll with navbar offset
   9. Category row parallax
   Extras: wishlist toggle, scroll-to-top
   ============================================ */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const scrollOffset = 74; // navbar height + breathing room

    /* ----------------------------------------
       1. NAVBAR SCROLL BEHAVIOR
       ---------------------------------------- */
    const navbar = document.getElementById('navbar');
    const toTopBtn = document.getElementById('toTop');

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      navbar.classList.toggle('scrolled', y > 80);
      toTopBtn.classList.toggle('visible', y > 600);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ----------------------------------------
       2. MOBILE MENU TOGGLE
       ---------------------------------------- */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuClose = document.getElementById('menuClose');

    function openMenu() {
      mobileMenu.classList.add('open');
      document.body.classList.add('menu-open');
      hamburger.setAttribute('aria-expanded', 'true');
      mobileMenu.setAttribute('aria-hidden', 'false');
    }

    function closeMenu() {
      mobileMenu.classList.remove('open');
      document.body.classList.remove('menu-open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }

    hamburger.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);
    mobileMenu.addEventListener('click', function (e) {
      if (e.target === mobileMenu) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });

    /* ----------------------------------------
       3. HERO PRODUCT SLIDER
       ---------------------------------------- */
    const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
    const heroNameEl = document.getElementById('heroProductName');
    const heroPriceEl = document.getElementById('heroProductPrice');
    const heroPrev = document.getElementById('heroPrev');
    const heroNext = document.getElementById('heroNext');

    let heroIndex = 0;
    let heroTimer = null;
    const HERO_INTERVAL = 5000;

    function showHeroSlide(index) {
      heroSlides.forEach(function (slide, i) {
        slide.classList.toggle('active', i === index);
      });
      const current = heroSlides[index];
      heroNameEl.textContent = current.dataset.name;
      heroPriceEl.textContent = current.dataset.price;
    }

    function nextHero() {
      heroIndex = (heroIndex + 1) % heroSlides.length;
      showHeroSlide(heroIndex);
      restartHeroTimer();
    }

    function prevHero() {
      heroIndex = (heroIndex - 1 + heroSlides.length) % heroSlides.length;
      showHeroSlide(heroIndex);
      restartHeroTimer();
    }

    function startHeroTimer() {
      if (heroSlides.length < 2 || prefersReducedMotion) return;
      heroTimer = setInterval(nextHero, HERO_INTERVAL);
    }

    function restartHeroTimer() {
      if (heroTimer) clearInterval(heroTimer);
      startHeroTimer();
    }

    heroNext.addEventListener('click', nextHero);
    heroPrev.addEventListener('click', prevHero);
    startHeroTimer();

    /* ----------------------------------------
       4. FEATURED PRODUCT SLIDER
       ---------------------------------------- */
    const featuredSlides = Array.from(document.querySelectorAll('.featured-slide'));
    const featuredNameEl = document.getElementById('featuredName');
    const featuredPriceEl = document.getElementById('featuredPrice');
    const featuredDescEl = document.getElementById('featuredDesc');
    const featuredDotsWrap = document.getElementById('featuredDots');

    let featuredIndex = 0;

    function showFeatured(index) {
      featuredSlides.forEach(function (slide, i) {
        slide.classList.toggle('active', i === index);
      });
      const current = featuredSlides[index];
      featuredNameEl.textContent = current.dataset.name;
      featuredPriceEl.textContent = current.dataset.price;
      featuredDescEl.textContent = current.dataset.desc;

      Array.from(featuredDotsWrap.children).forEach(function (dot, i) {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
    }

    // Build dot indicators
    featuredSlides.forEach(function (_, i) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Show featured product ' + (i + 1));
      dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
      dot.setAttribute('role', 'tab');
      dot.addEventListener('click', function () {
        featuredIndex = i;
        showFeatured(featuredIndex);
      });
      featuredDotsWrap.appendChild(dot);
    });

    if (featuredSlides.length) showFeatured(0);

    /* ----------------------------------------
       5. SCROLL ANIMATIONS (Intersection Observer)
       ---------------------------------------- */
    const animatedEls = document.querySelectorAll('.animate-on-scroll');

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const observer = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.delay || '0', 10);
            el.style.transitionDelay = delay + 'ms';
            el.classList.add('visible');
            obs.unobserve(el);
          }
        });
      }, { threshold: 0.2 });

      animatedEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      animatedEls.forEach(function (el) {
        el.classList.add('visible');
      });
    }

    /* ----------------------------------------
       6. PROJECTS DRAG-TO-SCROLL (mouse only)
       ---------------------------------------- */
    const track = document.getElementById('projectsTrack');

    if (track && window.matchMedia('(hover: hover)').matches && !prefersReducedMotion) {
      let isDown = false;
      let startX = 0;
      let startScrollLeft = 0;
      let dragged = false;

      track.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse') return;
        isDown = true;
        dragged = false;
        startX = e.clientX;
        startScrollLeft = track.scrollLeft;
        track.classList.add('dragging');
        track.setPointerCapture(e.pointerId);
      });

      track.addEventListener('pointermove', function (e) {
        if (!isDown) return;
        e.preventDefault();
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 5) dragged = true;
        track.scrollLeft = startScrollLeft - dx;
      });

      const endDrag = function () {
        isDown = false;
        track.classList.remove('dragging');
      };

      track.addEventListener('pointerup', endDrag);
      track.addEventListener('pointercancel', endDrag);

      // Suppress link clicks triggered right after a drag
      track.addEventListener('click', function (e) {
        if (dragged) {
          e.preventDefault();
          e.stopPropagation();
          dragged = false;
        }
      }, true);
    }

    /* ----------------------------------------
       7. NEWSLETTER FORM VALIDATION
       ---------------------------------------- */
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterEmail = document.getElementById('newsletterEmail');
    const newsletterError = document.getElementById('newsletterError');
    const newsletterSuccess = document.getElementById('newsletterSuccess');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (newsletterForm) {
      newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const value = newsletterEmail.value.trim();

        newsletterError.textContent = '';

        if (value === '') {
          newsletterError.textContent = 'Please enter your email address.';
          newsletterEmail.style.borderColor = '#FFB4A0';
          newsletterEmail.focus();
          return;
        }

        if (!emailRegex.test(value)) {
          newsletterError.textContent = 'Please enter a valid email address.';
          newsletterEmail.style.borderColor = '#FFB4A0';
          newsletterEmail.focus();
          return;
        }

        newsletterEmail.style.borderColor = '';
        newsletterForm.style.display = 'none';
        newsletterSuccess.classList.add('show');
      });

      newsletterEmail.addEventListener('input', function () {
        newsletterError.textContent = '';
        newsletterEmail.style.borderColor = '';
      });
    }

    /* ----------------------------------------
       8. SMOOTH SCROLL WITH NAVBAR OFFSET
       ---------------------------------------- */
    const anchors = document.querySelectorAll('a[href^="#"]');

    anchors.forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        closeMenu();

        const top = target.getBoundingClientRect().top + window.pageYOffset - scrollOffset;

        if (prefersReducedMotion) {
          window.scrollTo(0, top);
          return;
        }

        // Wait a beat so the mobile menu can start closing before we scroll
        window.setTimeout(function () {
          window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
        }, mobileMenu.classList.contains('open') ? 260 : 0);
      });
    });

    /* ----------------------------------------
       9. CATEGORY ROW PARALLAX
       ---------------------------------------- */
    const categoryRows = document.querySelectorAll('.category-row');

    if (window.matchMedia('(hover: hover)').matches && !prefersReducedMotion) {
      categoryRows.forEach(function (row) {
        const thumb = row.querySelector('.category-thumb');

        row.addEventListener('mousemove', function (e) {
          if (!thumb) return;
          const rect = row.getBoundingClientRect();
          const relX = e.clientX - (rect.left + rect.width / 2);
          const relY = e.clientY - (rect.top + rect.height / 2);
          const maxShift = 7;
          const x = (relX / rect.width) * maxShift * 2;
          const y = (relY / rect.height) * maxShift * 2;
          thumb.style.transform =
            'translate(' + clamp(x, -maxShift, maxShift) + 'px, ' +
            clamp(y, -maxShift, maxShift) + 'px) scale(1.05)';
        });

        row.addEventListener('mouseleave', function () {
          if (thumb) thumb.style.transform = '';
        });
      });
    }

    function clamp(value, min, max) {
      return Math.min(Math.max(value, min), max);
    }

    /* ----------------------------------------
       EXTRA: WISHLIST TOGGLE
       ---------------------------------------- */
    const wishlistBtn = document.getElementById('wishlistBtn');
    const wishlistIcon = document.getElementById('wishlistIcon');
    const wishlistText = document.getElementById('wishlistText');

    if (wishlistBtn) {
      wishlistBtn.addEventListener('click', function () {
        const isAdded = wishlistBtn.classList.toggle('added');
        wishlistIcon.className = isAdded ? 'ri-heart-fill' : 'ri-heart-line';
        wishlistText.textContent = isAdded ? 'Added to Wishlist' : 'Add to Wishlist';
      });
    }

    /* ----------------------------------------
       EXTRA: SCROLL TO TOP
       ---------------------------------------- */
    if (toTopBtn) {
      toTopBtn.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
      });
    }
  });
})();
