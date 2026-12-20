'use strict';

/* ═══════════════════════════════════════════════════════════
   THANGAPANDI ADITYA — PORTFOLIO SCRIPT
   Features:
   1. Lucide icons bootstrap
   2. Navigation — scroll state + mobile menu
   3. Active nav link tracking (IntersectionObserver)
   4. Scroll-reveal animations
   5. Smooth anchor scrolling
   6. Contact form handling
   7. Subtle cursor glow (desktop)
   8. Skill tag hover ripple
   9. Stagger-reveal for grid children
   10. Portrait placeholder interaction
══════════════════════════════════════════════════════════ */

// ─── Utilities ────────────────────────────────────────────
const $  = id  => document.getElementById(id);
const $$ = sel => document.querySelectorAll(sel);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ═══════════════════════════════════════════════════════════
   1. LUCIDE ICONS
══════════════════════════════════════════════════════════ */
(function initIcons() {
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }
})();

/* ═══════════════════════════════════════════════════════════
   2. NAVIGATION — Scroll state + Mobile menu
══════════════════════════════════════════════════════════ */
(function initNav() {
  const header    = $('site-header');
  const hamburger = $('hamburger');
  const mobileMenu= $('mobile-menu');
  if (!header) return;

  // Scroll state
  const updateScrollState = () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  // Mobile menu
  if (hamburger && mobileMenu) {
    const toggleMenu = open => {
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      mobileMenu.classList.toggle('open', open);
      mobileMenu.setAttribute('aria-hidden', !open);
      document.body.style.overflow = open ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.contains('open');
      toggleMenu(!isOpen);
    });

    // Close on link click
    mobileMenu.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    // Close on ESC
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && hamburger.classList.contains('open')) {
        toggleMenu(false);
        hamburger.focus();
      }
    });
  }
})();

/* ═══════════════════════════════════════════════════════════
   3. ACTIVE NAV LINK (Intersection Observer)
══════════════════════════════════════════════════════════ */
(function initActiveLinks() {
  const navLinks = $$('.nav-link');
  if (!navLinks.length) return;

  const sections = Array.from($$('section[id]'));
  if (!sections.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          const href = link.getAttribute('href') || '';
          link.classList.toggle('active', href === `#${id}`);
        });
      }
    });
  }, {
    threshold: 0.35,
    rootMargin: `-${68}px 0px 0px 0px`
  });

  sections.forEach(s => observer.observe(s));
})();

/* ═══════════════════════════════════════════════════════════
   4. SCROLL REVEAL
══════════════════════════════════════════════════════════ */
(function initReveal() {
  const els = $$('[data-reveal]');
  if (!els.length) return;

  if (prefersReducedMotion) {
    els.forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el    = entry.target;
      const delay = parseInt(el.getAttribute('data-delay') || '0', 10);

      setTimeout(() => {
        el.classList.add('revealed');
        // Stagger direct children if they have .stagger class
        const staggerKids = el.querySelectorAll('.stagger-child');
        staggerKids.forEach((child, i) => {
          setTimeout(() => child.classList.add('revealed'), i * 80);
        });
      }, delay);

      obs.unobserve(el);
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  els.forEach(el => observer.observe(el));
})();

/* ═══════════════════════════════════════════════════════════
   5. SMOOTH ANCHOR SCROLLING
══════════════════════════════════════════════════════════ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '68', 10);
    const top  = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: prefersReducedMotion ? 'instant' : 'smooth' });
  });
});

/* ═══════════════════════════════════════════════════════════
   6. CONTACT FORM
══════════════════════════════════════════════════════════ */
(function initContactForm() {
  const form    = $('contact-form');
  const success = $('form-success');
  const submit  = $('contact-submit');
  if (!form) return;

  const validate = () => {
    let valid = true;
    form.querySelectorAll('[required]').forEach(input => {
      input.classList.remove('invalid');
      const empty = !input.value.trim();
      const badEmail = input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value);
      if (empty || badEmail) {
        input.classList.add('invalid');
        valid = false;
      }
    });
    return valid;
  };

  // Real-time clear on input
  form.querySelectorAll('[required]').forEach(input => {
    input.addEventListener('input', () => input.classList.remove('invalid'));
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!validate()) return;

    const span = submit.querySelector('span');
    const icon = submit.querySelector('svg');
    if (span) span.textContent = 'Sending…';
    if (icon) icon.style.display = 'none';
    submit.disabled = true;

    // Simulate submission (replace with real endpoint or EmailJS)
    await new Promise(res => setTimeout(res, 1400));

    form.reset();
    if (span) span.textContent = 'Send Message';
    if (icon) icon.style.display = '';
    submit.disabled = false;

    if (success) {
      success.classList.add('visible');
      setTimeout(() => success.classList.remove('visible'), 6000);
    }
  });
})();

/* ═══════════════════════════════════════════════════════════
   7. SUBTLE CURSOR GLOW (desktop only)
══════════════════════════════════════════════════════════ */
(function initCursorGlow() {
  if (prefersReducedMotion || window.innerWidth < 768) return;

  const glow = document.createElement('div');
  Object.assign(glow.style, {
    position: 'fixed',
    top: 0, left: 0,
    width: '360px',
    height: '360px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(56,189,248,0.04) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: '0',
    transform: 'translate(-50%, -50%)',
    willChange: 'left, top',
    transition: 'opacity 0.3s',
  });
  document.body.appendChild(glow);

  let tx = -500, ty = -500, cx = -500, cy = -500;

  document.addEventListener('mousemove', e => { tx = e.clientX; ty = e.clientY; }, { passive: true });
  document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });

  const lerp = (a, b, t) => a + (b - a) * t;

  const tick = () => {
    cx = lerp(cx, tx, 0.07);
    cy = lerp(cy, ty, 0.07);
    glow.style.left = `${cx}px`;
    glow.style.top  = `${cy}px`;
    requestAnimationFrame(tick);
  };
  tick();
})();

/* ═══════════════════════════════════════════════════════════
   8. SKILL TAG — ripple on click
══════════════════════════════════════════════════════════ */
(function initSkillRipple() {
  $$('.skill-tag').forEach(tag => {
    tag.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect   = this.getBoundingClientRect();
      const size   = Math.max(rect.width, rect.height);
      Object.assign(ripple.style, {
        position: 'absolute',
        borderRadius: '50%',
        background: 'rgba(56,189,248,0.25)',
        width: `${size}px`,
        height: `${size}px`,
        left: `${e.clientX - rect.left - size/2}px`,
        top:  `${e.clientY - rect.top  - size/2}px`,
        transform: 'scale(0)',
        animation: 'skill-ripple 0.5s ease-out forwards',
        pointerEvents: 'none',
      });
      this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  // Inject keyframe
  const style = document.createElement('style');
  style.textContent = `
    @keyframes skill-ripple {
      to { transform: scale(2.5); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ═══════════════════════════════════════════════════════════
   9. STAGGER CARDS on reveal
══════════════════════════════════════════════════════════ */
(function initStagger() {
  if (prefersReducedMotion) return;

  const staggerContainers = [
    { selector: '.projects-grid', childSelector: '.project-card' },
    { selector: '.skills-grid',   childSelector: '.skill-category' },
    { selector: '.achievements-list', childSelector: '.achievement-item' },
    { selector: '.contact-links', childSelector: '.contact-link' },
  ];

  staggerContainers.forEach(({ selector, childSelector }) => {
    const container = document.querySelector(selector);
    if (!container) return;

    const children = container.querySelectorAll(childSelector);
    children.forEach(child => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(20px)';
      child.style.transition = 'opacity 0.5s cubic-bezier(0.16,1,0.3,1), transform 0.5s cubic-bezier(0.16,1,0.3,1)';
    });

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        children.forEach((child, i) => {
          setTimeout(() => {
            child.style.opacity = '1';
            child.style.transform = 'none';
          }, i * 90);
        });
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.1 });

    observer.observe(container);
  });
})();

/* ═══════════════════════════════════════════════════════════
   10. PORTRAIT HOVER — ring emphasis
══════════════════════════════════════════════════════════ */
(function initPortrait() {
  const frame = document.querySelector('.portrait-frame');
  if (!frame || prefersReducedMotion) return;

  const rings = frame.querySelectorAll('.portrait-ring');

  frame.addEventListener('mouseenter', () => {
    rings.forEach((r, i) => {
      r.style.opacity = '0.5';
      r.style.borderColor = 'rgba(56,189,248,0.4)';
    });
  });
  frame.addEventListener('mouseleave', () => {
    rings.forEach(r => {
      r.style.opacity = '';
      r.style.borderColor = '';
    });
  });
})();

/* ═══════════════════════════════════════════════════════════
   CONSOLE IDENTITY
══════════════════════════════════════════════════════════ */
console.log(
  '%c👨‍💻 Thangapandi Aditya — Portfolio',
  'color: #38bdf8; font-family: monospace; font-size: 13px; font-weight: bold;'
);
console.log(
  '%cProduct Support Engineer | EV Diagnostics | Euler Motors',
  'color: #64748b; font-family: monospace; font-size: 11px;'
);
