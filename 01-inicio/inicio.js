/* IV Simposio 2027 — JavaScript independiente de Inicio */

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
  const section = document.getElementById("simposio-countdown");
  if (!section) return;

  /*
    FECHA DE INICIO:
    28 DE ABRIL DE 2027
    HORA: 00:00
    ZONA HORARIA: COLOMBIA (UTC-5)
  */

  const eventDate = new Date("2027-04-28T00:00:00-05:00").getTime();

  const daysElement = section.querySelector("#cd-days");
  const hoursElement = section.querySelector("#cd-hours");
  const minutesElement = section.querySelector("#cd-minutes");
  const secondsElement = section.querySelector("#cd-seconds");
  const messageElement = section.querySelector("#cd-message");

  function updateCountdown() {
    const now = Date.now();
    const difference = eventDate - now;

    if (difference <= 0) {
      daysElement.textContent = "000";
      hoursElement.textContent = "00";
      minutesElement.textContent = "00";
      secondsElement.textContent = "00";

      if (messageElement) {
        messageElement.textContent = "¡El IV Simposio ha comenzado!";
      }

      clearInterval(countdownInterval);
      return;
    }

    const days = Math.floor(
      difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
      (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
      (difference / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(3, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();

  const countdownInterval = setInterval(updateCountdown, 1000);
})();
