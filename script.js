
// ========================================
// MENÚ MOBILE
// ========================================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú" : "Abrir menú"
    );
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Abrir menú");
    });
  });
}


// ========================================
// ANIMACIONES AL HACER SCROLL
// ========================================

const revealElements = document.querySelectorAll(
  ".section-label, .intro-grid, .service-item, .project-card, .process-item, .about-grid, .testimonial-card, .contact-grid"
);

revealElements.forEach(element => {
  element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


// ========================================
// ANIMACIÓN ESCALONADA DE CARDS
// ========================================

const cardGroups = [
  ".services-list .service-item",
  ".projects-grid .project-card",
  ".process-grid .process-item"
];

cardGroups.forEach(selector => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.style.transitionDelay = `${index * 100}ms`;
  });
});


// ========================================
// AÑO AUTOMÁTICO DEL FOOTER
// ========================================

const yearElement = document.querySelector("[data-year]");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// ========================================
// CERRAR MENÚ AL CAMBIAR A DESKTOP
// ========================================

window.addEventListener("resize", () => {
  if (window.innerWidth > 768 && nav && menuToggle) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú");
  }
});
