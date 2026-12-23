
/* IV Simposio 2027 - contenido administrable */
(function () {
  const script = document.currentScript;
  const url = script && script.dataset.content;
  if (!url) return;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    }[c]));
  }

  function iniciarCronometro() {
    const section = document.getElementById("simposio-countdown");
    if (!section) return;

    // Evita iniciar dos contadores sobre los mismos elementos.
    if (section.dataset.countdownStarted === "true") return;
    section.dataset.countdownStarted = "true";

    const eventDate = new Date("2027-04-28T00:00:00-05:00").getTime();

    const daysElement = section.querySelector("#cd-days");
    const hoursElement = section.querySelector("#cd-hours");
    const minutesElement = section.querySelector("#cd-minutes");
    const secondsElement = section.querySelector("#cd-seconds");
    const messageElement = section.querySelector("#cd-message");

    if (!daysElement || !hoursElement || !minutesElement || !secondsElement) {
      console.warn("CMS: faltan elementos del cronómetro.");
      return;
    }

    function updateCountdown() {
      const difference = eventDate - Date.now();

      if (difference <= 0) {
        daysElement.textContent = "000";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        if (messageElement) {
          messageElement.textContent = "¡El IV Simposio ha comenzado!";
        }

        clearInterval(interval);
        return;
      }

      daysElement.textContent = String(
        Math.floor(difference / 86400000)
      ).padStart(3, "0");

      hoursElement.textContent = String(
        Math.floor(difference / 3600000) % 24
      ).padStart(2, "0");

      minutesElement.textContent = String(
        Math.floor(difference / 60000) % 60
      ).padStart(2, "0");

      secondsElement.textContent = String(
        Math.floor(difference / 1000) % 60
      ).padStart(2, "0");
    }

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
  }

  fetch(url, { cache: "no-store" })
    .then(response => {
      if (!response.ok) {
        throw new Error("No se pudo leer el contenido");
      }
      return response.json();
    })
    .then(data => {
      const target = document.querySelector("[data-cms-content]");
      if (!target || !data.contenido_completo) return;

      target.innerHTML = data.contenido_completo;
      target.dataset.cmsLoaded = "true";
      target.classList.add("cms-rendered-content");

      if (Array.isArray(data.ejes) && data.ejes.length) {
        const grid = document.createElement("div");
        grid.className = "ejes-grid";

        data.ejes.forEach((e, i) => {
          const card = document.createElement("article");
          card.className = "eje-card";
          card.innerHTML =
            '<span class="eje-numero">' +
            String(i + 1).padStart(2, "0") +
            '</span><h3>' + esc(e.titulo || e.nombre || '') +
            '</h3><p>' + esc(e.descripcion || '') + '</p>';
          grid.appendChild(card);
        });

        target.appendChild(grid);
      }

      if (Array.isArray(data.hitos) && data.hitos.length) {
        const list = document.createElement("div");
        list.className = "cms-hitos";

        data.hitos.forEach((h, i) => {
          const item = document.createElement("article");
          item.className = "cms-hito";
          item.innerHTML =
            '<span class="eje-numero">' +
            String(i + 1).padStart(2, "0") +
            '</span><p>' + esc(h.detalle || h.actividad || '') + '</p>';
          list.appendChild(item);
        });

        target.appendChild(list);
      }

      // El HTML ya está insertado: ahora sí puede arrancar el cronómetro.
      iniciarCronometro();
    })
    .catch(err => {
      console.warn("CMS: se conserva el contenido HTML original.", err);
    });
})();
