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

  // List of roles to cycle through
  const roles = [
    'Software Developer',
    'Frontend Engineer',
    'Backend Developer',
    'Problem Solver',
    'Open Source Enthusiast',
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

}); // end DOMContentLoaded
