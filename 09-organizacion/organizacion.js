/* IV Simposio 2027 — JavaScript independiente de Organización */

(function () {
  const header = document.getElementById("simposio-header");
  if (!header) return;

  const toggle = header.querySelector(".menu-toggle");
  const navigation = header.querySelector(".main-nav");
  const closeButton = header.querySelector(".sidebar-close");
  if (!toggle || !navigation) return;

  function setMenuState(isOpen) {
    navigation.classList.toggle("active", isOpen);
    document.body.classList.toggle("simposio-sidebar-open", isOpen && window.innerWidth > 900);
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación");
    toggle.textContent = "☰"; // El botón superior conserva el icono hamburguesa; el panel tiene su propio botón de cierre.
  }

  toggle.addEventListener("click", function () {
    setMenuState(!navigation.classList.contains("active"));
  });

  if (closeButton) {
    closeButton.addEventListener("click", function () {
      setMenuState(false);
      toggle.focus();
    });
  }

  navigation.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuState(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && navigation.classList.contains("active")) {
      setMenuState(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth <= 900 && document.body.classList.contains("simposio-sidebar-open")) {
      document.body.classList.remove("simposio-sidebar-open");
    }
  });
})();

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('#simposio-organizacion .org-institution-card[data-institution-url]').forEach(function (card) {
    function openInstitutionPage() {
      window.open(card.dataset.institutionUrl, '_blank', 'noopener,noreferrer');
    }
    card.addEventListener('click', openInstitutionPage);
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openInstitutionPage();
      }
    });
  });
});



document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('#simposio-organizacion .org-phitec-card[data-external-url]').forEach(function (card) {
    function openPhitec() {
      window.open(card.dataset.externalUrl, '_blank', 'noopener,noreferrer');
    }
    card.addEventListener('click', openPhitec);
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPhitec();
      }
    });
  });
});
