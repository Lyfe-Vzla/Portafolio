// Js/App.js

document.addEventListener("DOMContentLoaded", function () {
  
  // 1. Inicializar AOS (Animaciones on Scroll)
  AOS.init({
    duration: 1000, // Duración de la animación en ms
    once: true,     // La animación solo ocurre una vez (no se repite al subir)
    offset: 100,    // Distancia antes de activar la animación
  });

  // 2. Efecto Navbar al hacer Scroll
  // Cambia la transparencia del menú cuando el usuario baja
  const navbar = document.querySelector(".navbar");
  
  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  });

  // 3. Cerrar el menú móvil automáticamente al hacer click en un enlace
  const navLinks = document.querySelectorAll(".nav-link");
  const navbarCollapse = document.querySelector(".navbar-collapse");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      // Solo colapsar si estamos en modo móvil (el menú está expandido)
      if (navbarCollapse.classList.contains("show")) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });

});