/* IV Simposio 2027 — JavaScript independiente de Cronograma */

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
  const section = document.getElementById('simposio-cronograma');
  const modal = document.getElementById('cron-stage-modal');
  if (!section || !modal || modal.dataset.ready === 'true') return;
  modal.dataset.ready = 'true';

  const cards = Array.from(section.querySelectorAll('.cron-card'));
  const number = modal.querySelector('#cron-modal-number');
  const category = modal.querySelector('#cron-modal-category');
  const count = modal.querySelector('#cron-modal-count');
  const title = modal.querySelector('#cron-modal-title');
  const date = modal.querySelector('#cron-modal-date');
  const currentStatus = modal.querySelector('#cron-modal-current');
  const prev = modal.querySelector('#cron-modal-prev');
  const next = modal.querySelector('#cron-modal-next');
  const close = modal.querySelector('.cron-modal-close');
  let activeIndex = 0;
  let previousFocus = null;

  function getTimelineState() {
    const milestones = [
      { date: '2026-11-30', label: 'Convocatoria' },
      { date: '2027-01-18', label: 'Recepción de propuestas' },
      { date: '2027-02-18', label: 'Cierre de recepción' },
      { date: '2027-02-19', label: 'Verificación' },
      { date: '2027-02-24', label: 'Evaluación' },
      { date: '2027-03-18', label: 'Resultados' },
      { date: '2027-04-01', label: 'Organización' },
      { date: '2027-04-28', label: 'Encuentro académico' }
    ];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dates = milestones.map(function (m) {
      const p = m.date.split('-').map(Number);
      return new Date(p[0], p[1] - 1, p[2]);
    });
    let currentIndex = -1;
    dates.forEach(function (d, i) { if (d <= today) currentIndex = i; });
    return { milestones: milestones, currentIndex: currentIndex, today: today };
  }

  function updateCurrentStatus(selectedIndex) {
    const timeline = getTimelineState();
    const milestone = timeline.milestones[selectedIndex];
    currentStatus.classList.remove('is-upcoming', 'is-complete');

    if (timeline.today > new Date(2027, 3, 29)) {
      currentStatus.textContent = 'Evento finalizado';
      currentStatus.classList.add('is-complete');
      return;
    }

    if (selectedIndex < timeline.currentIndex) {
      currentStatus.textContent = 'Etapa completada · ' + milestone.label;
      currentStatus.classList.add('is-complete');
    } else if (selectedIndex === timeline.currentIndex) {
      currentStatus.textContent = 'Etapa actual · ' + milestone.label;
    } else {
      currentStatus.textContent = 'Próxima etapa · ' + milestone.label;
      currentStatus.classList.add('is-upcoming');
    }
  }

  function showStage(index) {
    if (index < 0 || index >= cards.length) return;
    activeIndex = index;
    const card = cards[index];
    number.textContent = card.querySelector('.cron-number').textContent.trim();
    category.textContent = card.querySelector('.cron-card-label').textContent.trim();
    title.textContent = card.querySelector('h4').textContent.trim();
    date.textContent = card.querySelector('.cron-date').textContent.trim();
    count.textContent = 'Etapa ' + (index + 1) + ' de ' + cards.length;
    updateCurrentStatus(index);
    prev.disabled = index === 0;
    next.disabled = index === cards.length - 1;
  }

  function openModal(index) {
    previousFocus = document.activeElement;
    showStage(index);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    close.focus();
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (previousFocus && typeof previousFocus.focus === 'function') previousFocus.focus();
  }

  cards.forEach(function (card, index) {
    card.addEventListener('click', function () { openModal(index); });
    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openModal(index);
      }
    });
  });

  close.addEventListener('click', closeModal);
  prev.addEventListener('click', function () { showStage(activeIndex - 1); });
  next.addEventListener('click', function () { showStage(activeIndex + 1); });
  modal.addEventListener('click', function (event) {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', function (event) {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    if (event.key === 'ArrowLeft') showStage(activeIndex - 1);
    if (event.key === 'ArrowRight') showStage(activeIndex + 1);
  });
})();
