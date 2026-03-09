/* ================================================================
   script.js  –  Lapercode Portfolio
   Features:
     1. Sticky navbar shadow on scroll
     2. Mobile hamburger menu toggle
     3. Auto-close mobile menu on nav-link click
     4. Active nav-link highlight based on scroll position
     5. Typing effect (Hero section)
     6. Scroll-reveal animation (IntersectionObserver)
     7. Auto-update footer copyright year
     8. Particle network background (Canvas API)
================================================================ */

'use strict';

/* ──────────────────────────────────────────────────────────────
   HELPER – wait for DOM to be fully parsed before running code
────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     1. NAVBAR – add shadow / "scrolled" class on scroll
  ============================================================ */
  const navbar = document.getElementById('navbar');

  function handleNavbarScroll() {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  // Run once on load in case page starts mid-scroll
  handleNavbarScroll();


  /* ============================================================
     2. HAMBURGER – mobile menu open / close
  ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });


  /* ============================================================
     3. AUTO-CLOSE mobile menu when a nav link is clicked
  ============================================================ */
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });


  /* ============================================================
     4. ACTIVE NAV LINK – highlight the current section in navbar
        Uses IntersectionObserver to detect which section is visible
  ============================================================ */
  const sections  = document.querySelectorAll('section[id]');
  const allLinks  = document.querySelectorAll('.nav-link');

  // Map each href to the corresponding section element
  function buildSectionMap() {
    const map = {};
    allLinks.forEach(link => {
      const id = link.getAttribute('href').replace('#', '');
      const el = document.getElementById(id);
      if (el) map[id] = link;
    });
    return map;
  }

  const sectionLinkMap = buildSectionMap();

  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Remove active from all links
          allLinks.forEach(l => l.classList.remove('active'));
          // Add active to the matching link
          const activeLink = sectionLinkMap[entry.target.id];
          if (activeLink) activeLink.classList.add('active');
        }
      });
    },
    {
      // Trigger when section reaches the top quarter of the viewport
      rootMargin: `-${navbar.offsetHeight}px 0px -60% 0px`,
      threshold: 0,
    }
  );

  sections.forEach(section => sectionObserver.observe(section));


  /* ============================================================
     5. TYPING EFFECT – cycles through an array of role strings
  ============================================================ */
  const typedEl = document.getElementById('typed-text');

  // List of things to cycle through
  const roles = [
    'building web apps.',
    'writing clean code.',
    'solving problems.',
    'creating 2D games.',
    'learning new things.',
  ];

  let roleIndex    = 0;   // current role in the array
  let charIndex    = 0;   // current character position
  let isDeleting   = false;

  // Speeds (ms)
  const TYPE_SPEED   = 90;   // time per character while typing
  const DELETE_SPEED = 50;   // time per character while deleting
  const PAUSE_END    = 1800; // pause at end of a fully typed word
  const PAUSE_START  = 300;  // pause before typing next word

  function typeEffect() {
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
      // ── TYPING ──
      charIndex++;
      typedEl.textContent = currentRole.substring(0, charIndex);

      if (charIndex === currentRole.length) {
        // Finished typing – pause then start deleting
        isDeleting = true;
        setTimeout(typeEffect, PAUSE_END);
        return;
      }
      setTimeout(typeEffect, TYPE_SPEED);

    } else {
      // ── DELETING ──
      charIndex--;
      typedEl.textContent = currentRole.substring(0, charIndex);

      if (charIndex === 0) {
        // Finished deleting – move to next role
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, PAUSE_START);
        return;
      }
      setTimeout(typeEffect, DELETE_SPEED);
    }
  }

  // Kick off the typing effect
  typeEffect();


  /* ============================================================
     6. SCROLL-REVEAL – fade-up animation using IntersectionObserver
        HTML elements receive .reveal class here; CSS handles animation
  ============================================================ */

  // Elements to animate (add selectors as needed)
  const revealTargets = [
    // About section
    '.about__content',
    '.about__card',
    // Skills
    '.skill-card',
    // Projects
    '.project-card',
    // Section tags & titles
    '.section__tag',
    '.section__title',
  ];

  // Add .reveal class to all target elements
  document.querySelectorAll(revealTargets.join(',')).forEach((el, i) => {
    el.classList.add('reveal');

    // Stagger cards by adding a data-delay attribute (1–5)
    const delay = (i % 5) + 1;
    el.setAttribute('data-delay', delay);
  });

  // Observer: trigger when element enters viewport
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after first reveal to save resources
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12, // trigger when 12% of element is visible
    }
  );

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


  /* ============================================================
     7. FOOTER YEAR – auto-update copyright year
  ============================================================ */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }


  /* ============================================================
     8. CONTACT FORM – client-side validation + mailto fallback
        (Static site: opens default mail client with pre-filled data.
         Replace with a FormSubmit / EmailJS endpoint for real sending.)
  ============================================================ */
  const contactForm = document.getElementById('contact-form');
  const formToast   = document.getElementById('form-toast');

  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const name    = contactForm.cf_name    ? contactForm.cf_name.value.trim()    : contactForm.querySelector('#cf-name').value.trim();
      const email   = contactForm.cf_email   ? contactForm.cf_email.value.trim()   : contactForm.querySelector('#cf-email').value.trim();
      const message = contactForm.cf_message ? contactForm.cf_message.value.trim() : contactForm.querySelector('#cf-message').value.trim();

      /* Basic validation */
      if (!name || !email || !message) {
        showToast('⚠️ Please fill in all fields.', 'error');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('⚠️ Please enter a valid email address.', 'error');
        return;
      }

      /* Open mailto as fallback for static sites */
      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body    = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:lapercode@example.com?subject=${subject}&body=${body}`;

      showToast('✅ Opening your mail client… Thank you!', 'success');
      contactForm.reset();
    });
  }

  function showToast(msg, type) {
    if (!formToast) return;
    formToast.textContent = msg;
    formToast.className   = `form-toast ${type}`;
    setTimeout(() => { formToast.textContent = ''; formToast.className = 'form-toast'; }, 5000);
  }

}); // end DOMContentLoaded


/* ================================================================
   8. PARTICLE NETWORK BACKGROUND
   – Floating dots that move slowly and connect with lines
     when they're close enough. Mouse interaction: dots are
     gently attracted toward the cursor.
================================================================ */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  /* ── Config ──────────────────────────────────────────────── */
  const CONFIG = {
    count:          90,       // number of particles
    maxRadius:      2.2,      // max dot radius (px)
    speed:          0.4,      // base movement speed
    lineDistance:   140,      // max distance to draw a connecting line
    dotColor:       '37, 99, 235',    // RGB for dots  (accent blue – light mode)
    lineColor:      '37, 99, 235',    // RGB for lines
    mouseRadius:    160,      // attraction radius around cursor
    mouseStrength:  0.018,    // how strongly dots drift toward mouse
  };

  /* ── State ───────────────────────────────────────────────── */
  let W, H;
  let particles = [];
  let mouse = { x: -9999, y: -9999 };
  let animId;

  /* ── Resize: fill the hero section ──────────────────────── */
  function resize() {
    const hero = canvas.parentElement;
    W = canvas.width  = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  }

  /* ── Particle class ──────────────────────────────────────── */
  class Particle {
    constructor() { this.reset(true); }

    reset(initial = false) {
      this.x  = Math.random() * W;
      this.y  = initial ? Math.random() * H : (Math.random() > 0.5 ? -5 : H + 5);
      this.r  = Math.random() * CONFIG.maxRadius + 0.8;
      // random velocity direction
      const angle = Math.random() * Math.PI * 2;
      const spd   = (Math.random() * 0.5 + 0.2) * CONFIG.speed;
      this.vx = Math.cos(angle) * spd;
      this.vy = Math.sin(angle) * spd;
      this.alpha = Math.random() * 0.5 + 0.3;
    }

    update() {
      /* gentle mouse attraction */
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < CONFIG.mouseRadius) {
        this.vx += (dx / dist) * CONFIG.mouseStrength;
        this.vy += (dy / dist) * CONFIG.mouseStrength;
      }

      /* clamp speed so particles don't fly away */
      const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
      if (speed > CONFIG.speed * 2) {
        this.vx = (this.vx / speed) * CONFIG.speed * 2;
        this.vy = (this.vy / speed) * CONFIG.speed * 2;
      }

      this.x += this.vx;
      this.y += this.vy;

      /* wrap around edges */
      if (this.x < -10) this.x = W + 10;
      if (this.x > W + 10) this.x = -10;
      if (this.y < -10) this.y = H + 10;
      if (this.y > H + 10) this.y = -10;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${CONFIG.dotColor}, ${this.alpha})`;
      ctx.fill();
    }
  }

  /* ── Build particle array ────────────────────────────────── */
  function build() {
    particles = [];
    for (let i = 0; i < CONFIG.count; i++) {
      particles.push(new Particle());
    }
  }

  /* ── Draw connecting lines between close particles ───────── */
  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < CONFIG.lineDistance) {
          /* opacity fades with distance */
          const opacity = (1 - dist / CONFIG.lineDistance) * 0.35;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(${CONFIG.lineColor}, ${opacity})`;
          ctx.lineWidth   = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  /* ── Animation loop ──────────────────────────────────────── */
  function loop() {
    ctx.clearRect(0, 0, W, H);
    drawLines();
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(loop);
  }

  /* ── Mouse tracking (only inside the hero) ───────────────── */
  canvas.parentElement.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  canvas.parentElement.addEventListener('mouseleave', () => {
    mouse.x = -9999;
    mouse.y = -9999;
  });

  /* ── Responsive: rebuild on resize ───────────────────────── */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      cancelAnimationFrame(animId);
      resize();
      build();
      loop();
    }, 150);
  });

  /* ── Boot ────────────────────────────────────────────────── */
  resize();
  build();
  loop();
})();
