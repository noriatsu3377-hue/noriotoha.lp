document.addEventListener("DOMContentLoaded", () => {
  // MatchMedia also reverts animations when the preference changes at runtime.
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      document.querySelectorAll('.gsap-fade-up').forEach(el => {
        gsap.fromTo(el, { opacity: 0, y: 12 }, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power1.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true }
        });
      });
    });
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
        header.style.backgroundColor = "rgba(14, 14, 14, 0.95)";
        header.style.backdropFilter = "blur(8px)";
        header.style.borderBottom = "1px solid var(--c-tetsuguro)";
      } else {
        header.style.mixBlendMode = "normal";
        header.style.backgroundColor = "transparent";
        header.style.backdropFilter = "none";
        header.style.borderBottom = "none";
      }
    }, { passive: true });
  }

});
