/* IV Simposio 2027 — JavaScript independiente de Ejes temáticos */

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
      const seccion = document.getElementById('simposio-ejes');

      if (!seccion || seccion.dataset.modalInicializado === 'true') {
        return;
      }

      seccion.dataset.modalInicializado = 'true';

      const modal = seccion.querySelector('.ejes-modal');
      const cerrar = seccion.querySelector('.ejes-modal-cerrar');
      const titulo = seccion.querySelector('#ejes-modal-titulo');
      const descripcion = seccion.querySelector('#ejes-modal-descripcion');
      const etiqueta = seccion.querySelector('#ejes-modal-etiqueta');
      const tarjetas = seccion.querySelectorAll('.eje-card');

      let tarjetaAnterior = null;

      function abrirModal(tarjeta) {
        tarjetaAnterior = tarjeta;

        const numero = String(tarjeta.dataset.eje).padStart(2, '0');

        etiqueta.textContent = 'EJE ' + numero;
        titulo.textContent = tarjeta.dataset.titulo;
        descripcion.textContent = tarjeta.dataset.descripcion;

        modal.classList.add('activo');
        modal.setAttribute('aria-hidden', 'false');

        document.body.style.overflow = 'hidden';

        cerrar.focus();
      }

      function cerrarModal() {
        modal.classList.remove('activo');
        modal.setAttribute('aria-hidden', 'true');

        document.body.style.overflow = '';

        if (tarjetaAnterior) {
          tarjetaAnterior.focus();
        }
      }

      tarjetas.forEach(function (tarjeta) {
        tarjeta.addEventListener('click', function () {
          abrirModal(tarjeta);
        });
      });

      cerrar.addEventListener('click', cerrarModal);

      modal.addEventListener('click', function (evento) {
        if (evento.target === modal) {
          cerrarModal();
        }
      });

      document.addEventListener('keydown', function (evento) {
        if (!modal.classList.contains('activo')) {
          return;
        }

        if (evento.key === 'Escape') {
          cerrarModal();
        }
      });
    })();
