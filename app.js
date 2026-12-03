document.addEventListener("DOMContentLoaded", () => {
  // --- Check prefers-reduced-motion ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- GSAP Registry ---
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // --- Cinematic Opening Animation ---
  const openingOverlay = document.getElementById("opening-overlay");
  
  if (openingOverlay) {
    let visited = false;
    try { visited = sessionStorage.getItem("zero_visited"); } catch (_) { /* Storage may be unavailable. */ }

    if (visited || prefersReducedMotion) {
      // Skip animation if visited or reduced motion is preferred
      openingOverlay.style.display = "none";
      initScrollAnimations();
    } else {
      // Play opening animation (~3 seconds total)
      if (typeof gsap !== 'undefined') {
        openingOverlay.style.display = "flex";
        const tl = gsap.timeline({
          onComplete: () => {
            openingOverlay.style.display = "none";
            try { sessionStorage.setItem("zero_visited", "true"); } catch (_) { /* Animation remains optional. */ }
            initScrollAnimations();
          }
        });

        // Ensure elements are visible to GSAP but start at opacity 0
        gsap.set(".opening-circle, .opening-zero, .opening-text", { autoAlpha: 0 });

        tl.to(".opening-zero", { autoAlpha: 1, duration: 0.8, ease: "power2.out" })
          .to(".opening-circle", { autoAlpha: 1, scale: 1, duration: 1.0, ease: "power2.out" }, "-=0.4")
          .to(".opening-text", { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.2")
          .to(openingOverlay, { autoAlpha: 0, duration: 0.8, ease: "power2.inOut", delay: 0.8 });
      } else {
        // Fallback if GSAP fails to load
        openingOverlay.style.display = "none";
        initScrollAnimations();
      }
    }
  } else {
    initScrollAnimations();
  }

  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-links a");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isActive = menuToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", isActive ? "true" : "false");
      
      // Prevent body scrolling when menu is open
      document.body.style.overflow = isActive ? "hidden" : "";
    });

    // Close menu when clicking a link
    navItems.forEach(item => {
      item.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // --- Header Mix-Blend-Mode Fix on Scroll ---
  const header = document.querySelector("header");
  if (header) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.style.mixBlendMode = "normal";
        header.style.backgroundColor = "rgba(5, 5, 5, 0.85)";
        header.style.backdropFilter = "blur(8px)";
        header.style.borderBottom = "1px solid var(--c-tetsuguro)";
      } else {
        header.style.mixBlendMode = "difference";
        header.style.backgroundColor = "transparent";
        header.style.backdropFilter = "none";
        header.style.borderBottom = "none";
      }
    }, { passive: true });
  }

  // --- Initialize Scroll Animations (GSAP) ---
  function initScrollAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined' || prefersReducedMotion) {
      // If no GSAP or reduced motion, make everything visible immediately
      document.querySelectorAll(".gsap-fade-up").forEach(el => {
        el.style.opacity = "1";
        el.style.transform = "none";
      });
      return;
    }

    // Fade Up Elements
    const fadeUpElements = document.querySelectorAll(".gsap-fade-up");
    fadeUpElements.forEach(el => {
      gsap.fromTo(el, { opacity: 0, y: 30 }, {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power2.out"
      });
    });

    // Hero Background Parallax (Subtle)
    const heroBg = document.querySelector(".hero-bg");
    if (heroBg) {
      gsap.to(heroBg, {
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        },
        yPercent: 15, // Move slightly down
        ease: "none"
      });
    }

    // Huge Background Text Parallax ("ZERO")
    const hugeText = document.querySelector(".huge-bg-text");
    if (hugeText) {
      gsap.to(hugeText, {
        scrollTrigger: {
          trigger: "#why-zero",
          start: "top bottom",
          end: "bottom top",
          scrub: true
        },
        yPercent: 20,
        ease: "none"
      });
    }
  }
});
