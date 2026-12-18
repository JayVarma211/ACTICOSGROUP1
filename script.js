/* Acticos Group — single-page landing interactions */
(() => {
  'use strict';

  const doc = document;
  const navLinks = Array.from(doc.querySelectorAll('[data-nav-link]'));
  const mobileNav = doc.getElementById('mobile-nav');
  const menuToggle = doc.getElementById('menu-toggle');
  const menuIconOpen = menuToggle ? menuToggle.querySelector('.menu-icon-open') : null;
  const menuIconClose = menuToggle ? menuToggle.querySelector('.menu-icon-close') : null;
  const divisionSelect = doc.getElementById('inquiry-division');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  // A direct #home URL would otherwise land 77px down and tuck the hero under the header.
  if (window.location.hash === '#home') {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {
      /* Ignore restricted history contexts. */
    }
    window.scrollTo(0, 0);
  }

  /* ------------------------------------------------------------------------
     Mobile navigation
     ------------------------------------------------------------------------ */
  const isMenuOpen = () =>
    Boolean(menuToggle) && menuToggle.getAttribute('aria-expanded') === 'true';

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !open;
    if (menuIconOpen) menuIconOpen.hidden = open;
    if (menuIconClose) menuIconClose.hidden = !open;
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => setMenuOpen(!isMenuOpen()));
  }

  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.matchMedia('(min-width: 768px)').matches && isMenuOpen()) {
      setMenuOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     Section navigation + active nav state
     ------------------------------------------------------------------------ */
  let navLockUntil = 0;

  function setActiveSection(id) {
    navLinks.forEach((link) => {
      const isActive = link.dataset.nav === id;
      link.classList.toggle('is-active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function scrollToSection(id) {
    const target = doc.getElementById(id);
    if (!target) return;

    const instant = reducedMotion.matches;
    const behavior = instant ? 'auto' : 'smooth';
    if (id === 'home') {
      // The header sits in normal flow above the hero, so #home starts at y=77.
      // Scroll to the real top of the page rather than tucking the hero under the header.
      window.scrollTo({ top: 0, behavior });
    } else {
      target.scrollIntoView({ behavior, block: 'start' });
    }
    setActiveSection(id);
    // Keep the clicked destination highlighted while the smooth scroll settles.
    navLockUntil = performance.now() + (instant ? 100 : 900);

    try {
      if (id === 'home') {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      } else {
        history.replaceState(null, '', `#${id}`);
      }
    } catch {
      /* Some embedded/file contexts restrict history updates; scrolling still works. */
    }
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const id = link.dataset.nav;
      if (!id || !doc.getElementById(id)) return;
      // Let modified clicks (new tab / window) behave normally.
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
        return;
      }
      event.preventDefault();
      setMenuOpen(false);
      scrollToSection(id);
    });
  });

  if ('IntersectionObserver' in window) {
    let isFirstObservation = true;
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        // On tall viewports every section can be visible at once. Keep Home active
        // at the top instead of letting the tallest section win on first paint.
        if (isFirstObservation) {
          isFirstObservation = false;
          if (window.scrollY <= 2) return;
        }
        if (performance.now() < navLockUntil) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    ['home', 'about', 'contact'].forEach((id) => {
      const section = doc.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     Header "Get in Touch" shortcut
     ------------------------------------------------------------------------ */
  const getInTouch = doc.getElementById('get-in-touch');
  if (getInTouch) {
    getInTouch.addEventListener('click', () => {
      setMenuOpen(false);
      if (divisionSelect) divisionSelect.value = 'group';
      scrollToSection('contact');
    });
  }

  /* ------------------------------------------------------------------------
     Scroll reveal for the headquarters showcase
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(doc.querySelectorAll('.reveal'));
  if (revealElements.length > 0) {
    if ('IntersectionObserver' in window && !reducedMotion.matches) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );
      revealElements.forEach((element) => revealObserver.observe(element));
    } else {
      revealElements.forEach((element) => element.classList.add('is-visible'));
    }
  }

  /* ------------------------------------------------------------------------
     Project brief form
     ------------------------------------------------------------------------ */
  const form = doc.getElementById('inquiry-form');
  const successPanel = doc.getElementById('form-success');
  const resetButton = doc.getElementById('reset-form');
  const successName = doc.getElementById('success-name');
  const successDivision = doc.getElementById('success-division');
  const successEmail = doc.getElementById('success-email');
  const successMessage = doc.getElementById('success-message');

  const DIVISION_LABELS = {
    group: 'Group Partnerships',
    'sports-events': 'Acticos Sports & Events',
    infotech: 'Acticos Infotech',
    international: 'Acticos International',
  };

  if (form && successPanel) {
    const fields = {
      name: {
        input: doc.getElementById('inquiry-name'),
        error: doc.getElementById('inquiry-name-error'),
        validate(value) {
          return value.trim().length < 2
            ? 'Please enter your full name (at least 2 characters).'
            : '';
        },
      },
      email: {
        input: doc.getElementById('inquiry-email'),
        error: doc.getElementById('inquiry-email-error'),
        validate(value) {
          const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return pattern.test(value.trim())
            ? ''
            : 'Please enter a valid work or personal email address.';
        },
      },
      phone: {
        input: doc.getElementById('inquiry-phone'),
        error: doc.getElementById('inquiry-phone-error'),
        validate(value) {
          const digits = value.replace(/\D/g, '');
          if (digits.length > 0 && (digits.length < 8 || digits.length > 15)) {
            return 'Please enter a valid phone number, including country code.';
          }
          return '';
        },
      },
      message: {
        input: doc.getElementById('inquiry-message'),
        error: doc.getElementById('inquiry-message-error'),
        validate(value) {
          return value.trim().length < 10
            ? 'Please share a brief note about your inquiry (at least 10 characters).'
            : '';
        },
      },
    };

    const fieldKeys = ['name', 'email', 'phone', 'message'];

    function showFieldError(key, message) {
      const { input, error } = fields[key];
      error.textContent = message;
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', error.id);
    }

    function clearFieldError(key) {
      const { input, error } = fields[key];
      error.textContent = '';
      error.hidden = true;
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }

    function validateField(key) {
      const { input, validate } = fields[key];
      const message = validate(input.value);
      if (message) {
        showFieldError(key, message);
        return false;
      }
      clearFieldError(key);
      return true;
    }

    fieldKeys.forEach((key) => {
      const { input } = fields[key];
      input.addEventListener('input', () => {
        if (input.getAttribute('aria-invalid') === 'true') {
          clearFieldError(key);
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      let firstInvalid = null;
      fieldKeys.forEach((key) => {
        const isValid = validateField(key);
        if (!isValid && !firstInvalid) firstInvalid = fields[key].input;
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const values = {
        name: fields.name.input.value.trim(),
        email: fields.email.input.value.trim(),
        division: divisionSelect ? divisionSelect.value : 'group',
        message: fields.message.input.value.trim(),
      };

      if (successName) successName.textContent = values.name;
      if (successDivision) {
        successDivision.textContent = DIVISION_LABELS[values.division] || 'Acticos Group';
      }
      if (successEmail) successEmail.textContent = values.email;
      if (successMessage) successMessage.textContent = values.message;

      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus({ preventScroll: true });
    });

    if (resetButton) {
      resetButton.addEventListener('click', () => {
        const currentDivision = divisionSelect ? divisionSelect.value : 'group';

        successPanel.hidden = true;
        form.hidden = false;
        form.reset();
        if (divisionSelect) divisionSelect.value = currentDivision;

        fieldKeys.forEach(clearFieldError);
        fields.name.input.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Footer year
     ------------------------------------------------------------------------ */
  const yearElement = doc.getElementById('footer-year');
  if (yearElement) {
    yearElement.textContent = String(new Date().getFullYear());
  }
})();
