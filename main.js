/* ============================================================
   HUGO CASTAÑEDA — PREMIUM GSAP ANIMATION SYSTEM
   ============================================================ */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// ─── CONFIGURATION ───────────────────────────────────────────
const CONFIG = {
  ease: {
    smooth: "power3.out",
    expo: "expo.out",
    quart: "power4.out",
    inOut: "power2.inOut",
    none: "none"
  },
  duration: {
    fast: 0.5,
    base: 0.8,
    slow: 1.2,
    hero: 1.4
  }
};

// ─── GSAP DEFAULTS ───────────────────────────────────────────
gsap.defaults({
  duration: CONFIG.duration.base,
  ease: CONFIG.ease.smooth
});

// ─── UTILITY: Check for Reduced Motion ──────────────────────
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ─── NAVIGATION ──────────────────────────────────────────────
function initNavigation() {
  const nav = document.getElementById("nav");
  const toggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = document.querySelectorAll(".nav__mobile-link");

  // Scroll detection for nav style change
  ScrollTrigger.create({
    trigger: "#problema",
    start: "top 80%",
    onEnter: () => nav.classList.add("is-scrolled"),
    onLeaveBack: () => nav.classList.remove("is-scrolled")
  });

  // Mobile toggle
  if (toggle) {
    toggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("is-open");
    });
  }

  // Close mobile menu on link click
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("is-open");
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        const offset = target.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top: offset, behavior: "smooth" });
      }
    });
  });
}

// ─── HERO ANIMATIONS ─────────────────────────────────────────
function initHeroAnimations() {
  if (prefersReducedMotion) return;

  const heroTl = gsap.timeline({
    defaults: {
      duration: CONFIG.duration.hero,
      ease: CONFIG.ease.expo
    }
  });

  // Nav entrance
  heroTl.from("#nav", {
    y: -30,
    autoAlpha: 0,
    duration: CONFIG.duration.base
  });

  // Tagline
  heroTl.from(".hero__tagline", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base
  }, "-=0.6");

  // Title — line-by-line reveal
  heroTl.from(".hero__title .reveal-line > span", {
    y: "110%",
    duration: CONFIG.duration.hero,
    ease: CONFIG.ease.quart,
    stagger: 0.12
  }, "-=0.7");

  // Subtitle
  heroTl.from(".hero__subtitle", {
    y: 40,
    autoAlpha: 0,
    duration: CONFIG.duration.slow
  }, "-=0.9");

  // Action buttons
  heroTl.from(".hero__actions", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base
  }, "-=0.7");

  // Hero visual area
  heroTl.from("#hero-visual", {
    scale: 0.92,
    autoAlpha: 0,
    duration: CONFIG.duration.slow,
    ease: CONFIG.ease.quart
  }, "-=1.0");

  // Scroll indicator
  heroTl.from("#scroll-indicator", {
    autoAlpha: 0,
    y: 20,
    duration: CONFIG.duration.base
  }, "-=0.4");

  // Subtle scroll-based parallax on hero visual
  gsap.to("#hero-visual", {
    y: 60,
    ease: CONFIG.ease.none,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1
    }
  });

  // Fade out scroll indicator
  gsap.to("#scroll-indicator", {
    autoAlpha: 0,
    y: -10,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "30% top",
      scrub: true
    }
  });

  // Init Typewriter Effect
  initTypewriter();
}

// ─── TYPEWRITER EFFECT ───────────────────────────────────────
function initTypewriter() {
  const words = [
    { text: "convierten.", color: "var(--color-accent-pastel-1)" },
    { text: "venden.", color: "var(--color-accent-pastel-2)" },
    { text: "escalan.", color: "var(--color-accent-pastel-3)" },
    { text: "impactan.", color: "var(--color-accent-pastel-4)" }
  ];
  
  const typewriterElement = document.getElementById("typewriter");
  if (!typewriterElement) return;

  const mainTl = gsap.timeline({ repeat: -1 });

  words.forEach((wordObj, i) => {
    const textTl = gsap.timeline({
      repeatDelay: 2,
      repeat: 1,
      yoyo: true
    });

    textTl.to(typewriterElement, {
      duration: 1,
      text: wordObj.text,
      ease: "power2.inOut",
      onStart: () => {
        gsap.set(typewriterElement, { color: wordObj.color });
      }
    });

    mainTl.add(textTl);
  });
}

// ─── SCROLL REVEAL — Generic ────────────────────────────────
function createReveal(selector, vars, triggerStart) {
  const elements = document.querySelectorAll(selector);
  elements.forEach(el => {
    gsap.from(el, {
      ...vars,
      scrollTrigger: {
        trigger: el,
        start: triggerStart || "top 88%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ─── PROBLEM SECTION ANIMATIONS ──────────────────────────────
function initProblemAnimations() {
  if (prefersReducedMotion) return;

  // Header elements
  gsap.from(".problem__header .section-label", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".problem__header",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".problem__statement", {
    y: 50,
    autoAlpha: 0,
    duration: CONFIG.duration.slow,
    scrollTrigger: {
      trigger: ".problem__statement",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".problem__header > p:last-child", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".problem__header",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  // Cards — staggered batch reveal
  const cards = gsap.utils.toArray(".problem__card");
  cards.forEach((card, i) => {
    gsap.from(card, {
      y: 60,
      autoAlpha: 0,
      duration: CONFIG.duration.slow,
      delay: i * 0.1,
      ease: CONFIG.ease.quart,
      scrollTrigger: {
        trigger: card,
        start: "top 90%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ─── SERVICES SECTION ANIMATIONS ─────────────────────────────
function initServicesAnimations() {
  if (prefersReducedMotion) return;

  // Header
  gsap.from(".services__header .section-label", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".services__header",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".services__title", {
    y: 40,
    autoAlpha: 0,
    duration: CONFIG.duration.slow,
    scrollTrigger: {
      trigger: ".services__title",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".services__subtitle", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".services__subtitle",
      start: "top 88%",
      toggleActions: "play none none none"
    }
  });

  // Service items
  const items = gsap.utils.toArray(".service-item");
  items.forEach((item, i) => {
    gsap.from(item, {
      y: 50,
      autoAlpha: 0,
      duration: CONFIG.duration.slow,
      ease: CONFIG.ease.quart,
      scrollTrigger: {
        trigger: item,
        start: "top 90%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ─── PROCESS SECTION ANIMATIONS ──────────────────────────────
function initProcessAnimations() {
  if (prefersReducedMotion) return;

  // Header
  gsap.from(".process__header .section-label", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".process__header",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".process__title", {
    y: 50,
    autoAlpha: 0,
    duration: CONFIG.duration.slow,
    scrollTrigger: {
      trigger: ".process__title",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".process__subtitle", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".process__subtitle",
      start: "top 88%",
      toggleActions: "play none none none"
    }
  });

  // Steps — staggered
  const steps = gsap.utils.toArray(".process__step");
  steps.forEach((step, i) => {
    gsap.from(step, {
      y: 60,
      autoAlpha: 0,
      duration: CONFIG.duration.slow,
      delay: i * 0.08,
      ease: CONFIG.ease.quart,
      scrollTrigger: {
        trigger: step,
        start: "top 92%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ─── WORK SECTION ANIMATIONS ─────────────────────────────────
function initWorkAnimations() {
  if (prefersReducedMotion) return;

  // Header
  gsap.from(".work__header .section-label", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".work__header",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".work__title", {
    y: 40,
    autoAlpha: 0,
    duration: CONFIG.duration.slow,
    scrollTrigger: {
      trigger: ".work__title",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  gsap.from("#work-cta", {
    y: 20,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: "#work-cta",
      start: "top 90%",
      toggleActions: "play none none none"
    }
  });

  // Work cards with image scale
  const workCards = gsap.utils.toArray(".work__card");
  workCards.forEach((card, i) => {
    // Force visibility reset for cards
    gsap.set(card, { autoAlpha: 1, visibility: "visible", opacity: 1 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: "top 92%",
        toggleActions: "play none none none"
      }
    });

    tl.from(card, {
      y: 60,
      autoAlpha: 0,
      duration: CONFIG.duration.slow,
      ease: CONFIG.ease.quart
    });

    const img = card.querySelector(".work__card-image");
    if (img) {
      tl.from(img, {
        scale: 1.15,
        duration: CONFIG.duration.slow * 1.5,
        ease: CONFIG.ease.quart
      }, "<");
    }
  });

  // Subtle parallax on work card images
  document.querySelectorAll(".work__card-image").forEach(img => {
    gsap.to(img, {
      y: -30,
      ease: CONFIG.ease.none,
      scrollTrigger: {
        trigger: img.closest(".work__card"),
        start: "top bottom",
        end: "bottom top",
        scrub: 1.5
      }
    });
  });
}

// ─── DIFFERENTIATOR SECTION ANIMATIONS ───────────────────────
function initDifferentiatorAnimations() {
  if (prefersReducedMotion) return;

  gsap.from(".differentiator .section-label", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    scrollTrigger: {
      trigger: ".differentiator",
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });

  gsap.from(".differentiator__title", {
    y: 50,
    autoAlpha: 0,
    duration: CONFIG.duration.slow,
    scrollTrigger: {
      trigger: ".differentiator__title",
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });

  // Points — staggered
  const points = gsap.utils.toArray(".diff-point");
  points.forEach((point, i) => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: point,
        start: "top 88%",
        toggleActions: "play none none none"
      }
    });

    tl.from(point.querySelector(".diff-point__icon"), {
      scale: 0,
      autoAlpha: 0,
      duration: CONFIG.duration.fast,
      ease: "back.out(1.7)"
    });

    tl.from(point.querySelector(".diff-point__content"), {
      x: 30,
      autoAlpha: 0,
      duration: CONFIG.duration.base
    }, "-=0.3");
  });
}

// ─── CTA SECTION ANIMATIONS ─────────────────────────────────
function initCTAAnimations() {
  if (prefersReducedMotion) return;

  const ctaTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".cta",
      start: "top 80%",
      toggleActions: "play none none none"
    },
    defaults: {
      duration: CONFIG.duration.slow,
      ease: CONFIG.ease.quart
    }
  });

  ctaTl.from(".cta .section-label", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base
  });

  ctaTl.from(".cta__title", {
    y: 60,
    autoAlpha: 0
  }, "-=0.5");

  ctaTl.from(".cta__text", {
    y: 40,
    autoAlpha: 0,
    duration: CONFIG.duration.base
  }, "-=0.6");

  ctaTl.from(".cta__actions", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base
  }, "-=0.5");

  // Glow pulse animation
  gsap.to(".cta__glow", {
    scale: 1.1,
    autoAlpha: 0.6,
    duration: 3,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1
  });
}

// ─── FOOTER ANIMATIONS ──────────────────────────────────────
function initFooterAnimations() {
  if (prefersReducedMotion) return;

  gsap.from(".footer__inner > *", {
    y: 30,
    autoAlpha: 0,
    duration: CONFIG.duration.base,
    stagger: 0.15,
    scrollTrigger: {
      trigger: ".footer",
      start: "top 92%",
      toggleActions: "play none none none"
    }
  });
}

// ─── MAGNETIC BUTTON EFFECT ─────────────────────────────────
function initMagneticButtons() {
  if (prefersReducedMotion || window.innerWidth < 768) return;

  const buttons = document.querySelectorAll(".btn--cta, .btn--primary");

  buttons.forEach(btn => {
    const xTo = gsap.quickTo(btn, "x", { duration: 0.4, ease: "power3" });
    const yTo = gsap.quickTo(btn, "y", { duration: 0.4, ease: "power3" });

    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      xTo(x * 0.15);
      yTo(y * 0.15);
    });

    btn.addEventListener("mouseleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

// ─── CUSTOM CURSOR (subtle) ──────────────────────────────────
function initCustomCursor() {
  if (prefersReducedMotion || window.innerWidth < 768) return;

  const cursor = document.createElement("div");
  cursor.id = "custom-cursor";
  cursor.style.cssText = `
    position: fixed;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 1.5px solid var(--color-accent);
    pointer-events: none;
    z-index: 9999;
    mix-blend-mode: difference;
    opacity: 0;
    transform: translate(-50%, -50%);
    transition: width 0.3s ease, height 0.3s ease, opacity 0.3s ease;
  `;
  document.body.appendChild(cursor);

  const xTo = gsap.quickTo(cursor, "left", { duration: 0.15, ease: "power2" });
  const yTo = gsap.quickTo(cursor, "top", { duration: 0.15, ease: "power2" });

  document.addEventListener("mousemove", (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    cursor.style.opacity = "1";
  });

  document.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });

  // Grow cursor on interactive elements
  const interactives = document.querySelectorAll("a, button, .work__card, .service-item, .problem__card");
  interactives.forEach(el => {
    el.addEventListener("mouseenter", () => {
      cursor.style.width = "40px";
      cursor.style.height = "40px";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.width = "16px";
      cursor.style.height = "16px";
    });
  });
}

// ─── PRELOADER ANIMATION ────────────────────────────────────
function initPreloader() {
  const preloader = document.getElementById("preloader");
  if (!preloader) return;

  // Check if session storage flag exists
  const hasVisited = sessionStorage.getItem("hasVisited Hugo");

  if (hasVisited) {
    preloader.style.display = "none";
    ScrollTrigger.refresh();
    return;
  }

  const tl = gsap.timeline({
    onComplete: () => {
      preloader.style.display = "none";
      sessionStorage.setItem("hasVisited Hugo", "true");
      ScrollTrigger.refresh();
    }
  });

  // 1. Reveal Text with Typewriter Effect
  tl.fromTo(".preloader__text", 
    { text: "" },
    {
      text: "Marca la diferencia.",
      duration: 1.5,
      ease: "none",
      delay: 0.5
    }
  );

  tl.to(".preloader__text", {
    autoAlpha: 1,
    duration: 0.5,
    ease: "power2.out"
  }, "<");

  // 2. Hide Text
  tl.to(".preloader__text", {
    y: -40,
    autoAlpha: 0,
    duration: 0.8,
    ease: "expo.in",
    delay: 0.8
  });

  // 3. Reveal Logo
  tl.to(".preloader__logo-wrap", {
    autoAlpha: 1,
    visibility: "visible",
    duration: 1,
    ease: "power2.out"
  });

  // 4. Hide Logo & Slide up Preloader
  tl.to(".preloader__logo-wrap", {
    autoAlpha: 0,
    scale: 0.95,
    duration: 0.6,
    delay: 0.8
  });

  tl.to(preloader, {
    y: "-100%",
    duration: 1.2,
    ease: "expo.inOut"
  });
}

// ─── COOKIE BANNER ───────────────────────────────────────────
function initCookieBanner() {
  if (localStorage.getItem("cookie-consent")) return;

  const banner = document.createElement("div");
  banner.id = "cookie-banner";
  banner.innerHTML = `
    <div class="cookie-container">
      <div class="cookie-content">
        <p>Este sitio utiliza cookies para mejorar tu experiencia. Al navegar, aceptas nuestra <a href="politica-cookies.html">política de cookies</a>.</p>
      </div>
      <div class="cookie-actions">
        <button id="cookie-accept" class="btn btn--small">Aceptar</button>
      </div>
    </div>
  `;
  document.body.appendChild(banner);

  // Animate in
  gsap.from(banner, {
    y: 100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 2
  });

  document.getElementById("cookie-accept").addEventListener("click", () => {
    localStorage.setItem("cookie-consent", "true");
    gsap.to(banner, {
      y: 100,
      opacity: 0,
      duration: 0.8,
      ease: "power3.in",
      onComplete: () => banner.remove()
    });
  });
}

// ─── INITIALIZE EVERYTHING ──────────────────────────────────
function init() {
  initPreloader();
  initNavigation();
  initHeroAnimations();
  initProblemAnimations();
  initServicesAnimations();
  initProcessAnimations();
  initWorkAnimations();
  initDifferentiatorAnimations();
  initCTAAnimations();
  initFooterAnimations();
  initMagneticButtons();
  initCustomCursor();
  initCookieBanner();

  // Refresh ScrollTrigger after layout stabilizes
  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });
}

// Run on DOM ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
