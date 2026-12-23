/* IV Simposio 2027 — JavaScript independiente de El Simposio */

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

(function () {
  const section = document.getElementById('simposio-informacion');

  if (!section) return;

  const links = Array.from(
    section.querySelectorAll('.info-navigation a')
  );

  const sections = links
    .map(link => section.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function setActive(id) {
    links.forEach(link => {
      const isActive =
        link.getAttribute('href') === '#' + id;

      link.classList.toggle('active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  links.forEach(link => {
    link.addEventListener('click', function (event) {
      const target = section.querySelector(
        this.getAttribute('href')
      );

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

      setActive(target.id);
    });
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        const visibleSections = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) =>
            b.intersectionRatio - a.intersectionRatio
          );

        if (visibleSections.length) {
          setActive(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.2, 0.5, 0.8]
      }
    );

    sections.forEach(item => observer.observe(item));
  }
})();
