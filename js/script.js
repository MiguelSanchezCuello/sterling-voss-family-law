/**
 * Sterling & Voss Family Law — Main JavaScript
 * Handles: mobile nav, testimonial carousel, FAQ accordion,
 * attorney bio expansion, contact form validation,
 * email capture form, and sticky CTA button.
 */

(function () {
  'use strict';

  /* ── Utility: query helpers ──────────────────────────────── */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ════════════════════════════════════════════════════════════
     1. MOBILE NAV TOGGLE
     ════════════════════════════════════════════════════════════ */
  function initMobileNav() {
    const toggle = $('#nav-toggle');
    const drawer = $('#nav-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
      drawer.classList.toggle('is-open', !isOpen);
    });

    // Close drawer when a link is clicked
    $$('a', drawer).forEach(link => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('is-open');
      });
    });

    // Close drawer on Escape key
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        drawer.classList.remove('is-open');
        toggle.focus();
      }
    });
  }

  /* ════════════════════════════════════════════════════════════
     2. ACTIVE NAV LINK
     ════════════════════════════════════════════════════════════ */
  function initActiveNav() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    $$('.nav-links a, .nav-drawer a').forEach(link => {
      const href = link.getAttribute('href');
      if (href === page || (page === '' && href === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      }
    });
  }

  /* ════════════════════════════════════════════════════════════
     3. TESTIMONIAL CAROUSEL
     ════════════════════════════════════════════════════════════ */
  function initCarousel() {
    const carousel = $('.carousel');
    if (!carousel) return;

    const track = $('.carousel__track', carousel);
    const slides = $$('.carousel__slide', carousel);
    const dots = $$('.carousel__dot', carousel);
    const prevBtn = $('.carousel__btn--prev', carousel);
    const nextBtn = $('.carousel__btn--next', carousel);

    if (!track || slides.length === 0) return;

    let current = 0;
    let autoTimer = null;

    function goTo(index) {
      // Wrap around
      current = (index + slides.length) % slides.length;
      track.style.transform = `translateX(-${current * 100}%)`;

      dots.forEach((dot, i) => {
        const isActive = i === current;
        dot.classList.toggle('active', isActive);
        dot.setAttribute('aria-selected', String(isActive));
      });
    }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(() => goTo(current + 1), 5000);
    }

    function stopAuto() {
      if (autoTimer) clearInterval(autoTimer);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => { stopAuto(); goTo(current - 1); startAuto(); });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => { stopAuto(); goTo(current + 1); startAuto(); });
    }

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => { stopAuto(); goTo(i); startAuto(); });
    });

    // Keyboard support when carousel is focused
    carousel.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  { stopAuto(); goTo(current - 1); startAuto(); }
      if (e.key === 'ArrowRight') { stopAuto(); goTo(current + 1); startAuto(); }
    });

    // Touch swipe support
    let touchStartX = 0;
    carousel.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    carousel.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        stopAuto();
        goTo(diff > 0 ? current + 1 : current - 1);
        startAuto();
      }
    }, { passive: true });

    // Pause on hover
    carousel.addEventListener('mouseenter', stopAuto);
    carousel.addEventListener('mouseleave', startAuto);

    goTo(0);
    startAuto();
  }

  /* ════════════════════════════════════════════════════════════
     4. FAQ ACCORDION
     ════════════════════════════════════════════════════════════ */
  function initFAQ() {
    const faqItems = $$('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach(item => {
      const btn = $('.faq-item__question', item);
      const answer = $('.faq-item__answer', item);
      if (!btn || !answer) return;

      // Set initial ARIA state
      btn.setAttribute('aria-expanded', 'false');
      answer.setAttribute('role', 'region');

      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');

        // Close all others
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('is-open');
            const otherBtn = $('.faq-item__question', other);
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current
        item.classList.toggle('is-open', !isOpen);
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     5. ATTORNEY BIO ACCORDION CARDS
     ════════════════════════════════════════════════════════════ */
  function initBioCards() {
    const cards = $$('.bio-card');
    if (cards.length === 0) return;

    cards.forEach(card => {
      const header = $('.bio-card__header', card);
      const body = $('.bio-card__body', card);
      if (!header || !body) return;

      const id = 'bio-body-' + Math.random().toString(36).slice(2, 7);
      body.setAttribute('id', id);
      header.setAttribute('aria-expanded', 'false');
      header.setAttribute('aria-controls', id);

      header.addEventListener('click', () => {
        const isOpen = card.classList.contains('is-open');
        card.classList.toggle('is-open', !isOpen);
        header.setAttribute('aria-expanded', String(!isOpen));
      });

      header.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          header.click();
        }
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     6. CONTACT FORM VALIDATION
     ════════════════════════════════════════════════════════════ */
  function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;

    const successMsg = $('#form-success');

    function showError(input, message) {
      input.classList.add('error');
      let errEl = input.parentElement.querySelector('.field-error');
      if (!errEl) {
        errEl = document.createElement('span');
        errEl.className = 'field-error';
        errEl.setAttribute('role', 'alert');
        input.parentElement.appendChild(errEl);
      }
      errEl.textContent = message;
    }

    function clearError(input) {
      input.classList.remove('error');
      const errEl = input.parentElement.querySelector('.field-error');
      if (errEl) errEl.textContent = '';
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validatePhone(phone) {
      return /^[\d\s\-().+]{7,}$/.test(phone);
    }

    // Live validation on blur
    $$('input, select, textarea', form).forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.classList.contains('error')) validateField(field);
      });
    });

    function validateField(field) {
      const { name, value } = field;
      clearError(field);
      if (field.hasAttribute('required') && !value.trim()) {
        showError(field, 'This field is required.');
        return false;
      }
      if (name === 'email' && value && !validateEmail(value)) {
        showError(field, 'Please enter a valid email address.');
        return false;
      }
      if (name === 'phone' && value && !validatePhone(value)) {
        showError(field, 'Please enter a valid phone number.');
        return false;
      }
      return true;
    }

    form.addEventListener('submit', e => {
      e.preventDefault();
      let isValid = true;

      $$('input[required], select[required], textarea[required]', form).forEach(field => {
        if (!validateField(field)) isValid = false;
      });

      // Also validate optional email/phone if filled
      const emailField = form.querySelector('[name="email"]');
      const phoneField = form.querySelector('[name="phone"]');
      if (emailField && emailField.value && !validateEmail(emailField.value)) {
        showError(emailField, 'Please enter a valid email address.');
        isValid = false;
      }
      if (phoneField && phoneField.value && !validatePhone(phoneField.value)) {
        showError(phoneField, 'Please enter a valid phone number.');
        isValid = false;
      }

      if (isValid) {
        // Simulate form submission (replace with real endpoint)
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
          submitBtn.textContent = 'Sending…';
          submitBtn.disabled = true;
        }

        setTimeout(() => {
          form.style.display = 'none';
          if (successMsg) {
            successMsg.style.display = 'block';
            successMsg.focus();
          }
        }, 1200);
      } else {
        // Focus first error
        const firstError = form.querySelector('.error');
        if (firstError) firstError.focus();
      }
    });
  }

  /* ════════════════════════════════════════════════════════════
     7. EMAIL CAPTURE FORM (LEAD MAGNET)
     ════════════════════════════════════════════════════════════ */
  function initEmailCapture() {
    const form = $('#email-capture-form');
    if (!form) return;

    const successDiv = $('#email-capture-success');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const emailInput = form.querySelector('[name="lead-email"]');
      const nameInput  = form.querySelector('[name="lead-name"]');

      let valid = true;

      if (nameInput && !nameInput.value.trim()) {
        nameInput.style.borderColor = '#c0392b';
        valid = false;
      } else if (nameInput) {
        nameInput.style.borderColor = '';
      }

      if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
        if (emailInput) emailInput.style.borderColor = '#c0392b';
        valid = false;
      } else {
        emailInput.style.borderColor = '';
      }

      if (!valid) return;

      const btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

      setTimeout(() => {
        form.style.display = 'none';
        if (successDiv) {
          successDiv.style.display = 'block';
          successDiv.focus();
        }
      }, 1000);
    });
  }

  /* ════════════════════════════════════════════════════════════
     8. STICKY CTA BUTTON
     ════════════════════════════════════════════════════════════ */
  function initStickyCTA() {
    const cta = $('#sticky-cta');
    if (!cta) return;

    const showAfter = 300; // px scrolled before showing

    const observer = () => {
      if (window.scrollY > showAfter) {
        cta.classList.add('is-visible');
      } else {
        cta.classList.remove('is-visible');
      }
    };

    window.addEventListener('scroll', observer, { passive: true });
    observer(); // Run once on load
  }

  /* ════════════════════════════════════════════════════════════
     9. SMOOTH SCROLL for anchor links
     ════════════════════════════════════════════════════════════ */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach(link => {
      link.addEventListener('click', e => {
        const targetId = link.getAttribute('href').slice(1);
        const target = document.getElementById(targetId);
        if (!target) return;
        e.preventDefault();
        const headerH = document.querySelector('.site-header')?.offsetHeight || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ════════════════════════════════════════════════════════════
     10. INTERSECTION OBSERVER — fade in on scroll
     ════════════════════════════════════════════════════════════ */
  function initFadeIn() {
    if (!('IntersectionObserver' in window)) return;

    const elements = $$('[data-fade]');
    if (elements.length === 0) return;

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(el => obs.observe(el));
  }

  /* ════════════════════════════════════════════════════════════
     INIT — run everything on DOMContentLoaded
     ════════════════════════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    initMobileNav();
    initActiveNav();
    initCarousel();
    initFAQ();
    initBioCards();
    initContactForm();
    initEmailCapture();
    initStickyCTA();
    initSmoothScroll();
    initFadeIn();
  });

})();
