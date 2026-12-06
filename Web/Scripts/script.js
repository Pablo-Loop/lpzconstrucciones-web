document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú Hamburguesa Móvil
  const menuToggle = document.getElementById('menu-toggle');
  const navbar = document.getElementById('navbar');

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
      navbar.classList.toggle('active');
      const icon = menuToggle.querySelector('i');
      if (navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });
  }

  // 2. Control de Formulario de Contacto
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('¡Gracias por comunicarte con LPZ Construcciones! Nos pondremos en contacto pronto.');
      contactForm.reset();
    });
  }

});

// Lógica del Slider de Proyectos Destacados
  const track = document.getElementById('projects-track');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const counter = document.getElementById('slider-counter');
  const progressFill = document.getElementById('progress-fill');

  let currentIndex = 0;
  const totalSlides = 5; // Total de pasos del indicador (1/5)

  function updateSlider() {
    const firstCard = track.querySelector('.project-card');
    if (firstCard) {
      const cardWidth = firstCard.offsetWidth + 30; // 30px es el gap entre tarjetas
      // Evita deslizar más allá de las tarjetas reales disponibles en el DOM
      const maxCardScroll = Math.max(0, track.children.length - (window.innerWidth > 900 ? 2 : 1));
      const slideOffset = Math.min(currentIndex, maxCardScroll);
      track.style.transform = `translateX(-${slideOffset * cardWidth}px)`;
    }

    // Actualiza texto (1/5, 2/5, etc.)
    if (counter) {
      counter.textContent = `${currentIndex + 1}/${totalSlides}`;
    }

    // Actualiza porcentaje de la barra roja
    if (progressFill) {
      const percentage = ((currentIndex + 1) / totalSlides) * 100;
      progressFill.style.width = `${percentage}%`;
    }

    // Estado de los botones en los extremos
    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === totalSlides - 1;
  }

  if (nextBtn && prevBtn && track) {
    nextBtn.addEventListener('click', () => {
      if (currentIndex < totalSlides - 1) {
        currentIndex++;
        updateSlider();
      }
    });

    prevBtn.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    window.addEventListener('resize', updateSlider);
    updateSlider(); // Inicializa barra al 20% (1/5) y bloquea botón izquierdo
  }

  // 4. Filtro de Proyectos por Categoría (proyectos.html)
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  function applyFilter(category) {
    portfolioCards.forEach((card) => {
      const cardCat = card.getAttribute('data-category');
      if (category === 'all' || cardCat === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  }

  if (filterButtons.length > 0 && portfolioCards.length > 0) {
    // Inicia filtrando por la categoría activa por defecto ("construccion" como en el wireframe)
    const initialActive = document.querySelector('.filter-btn.active');
    if (initialActive) {
      applyFilter(initialActive.getAttribute('data-filter'));
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
  }

  // 5. Modal Superpuesto con Galería de Fotos por Proyecto
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalTitle = document.getElementById('modal-title');
  const modalBadge = document.getElementById('modal-badge');
  const modalLocation = document.getElementById('modal-location');
  const modalDescription = document.getElementById('modal-description');
  const modalCounter = document.getElementById('modal-counter');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');

  let currentModalImages = [];
  let currentModalIndex = 0;

  function renderModalImage() {
    if (!currentModalImages.length) return;
    modalImg.src = currentModalImages[currentModalIndex];
    modalImg.alt = modalTitle.textContent;
    modalCounter.textContent = `${currentModalIndex + 1} / ${currentModalImages.length}`;

    // Oculta las flechas si el proyecto solo tiene 1 foto
    const showArrows = currentModalImages.length > 1 ? 'flex' : 'none';
    modalPrev.style.display = showArrows;
    modalNext.style.display = showArrows;
  }

  function openProjectModal(card) {
    const imagesAttr = card.getAttribute('data-images') || '';
    currentModalImages = imagesAttr.split(',').map((url) => url.trim()).filter(Boolean);
    currentModalIndex = 0;

    modalTitle.textContent = card.getAttribute('data-title') || '';
    modalBadge.textContent = `• ${card.getAttribute('data-badge') || ''}`;
    modalLocation.textContent = card.getAttribute('data-location') || '';
    modalDescription.textContent = card.getAttribute('data-description') || '';

    renderModalImage();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Bloquea el scroll del fondo
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  if (modal && portfolioCards.length > 0) {
    portfolioCards.forEach((card) => {
      card.addEventListener('click', () => openProjectModal(card));
    });

    modalPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      currentModalIndex = (currentModalIndex - 1 + currentModalImages.length) % currentModalImages.length;
      renderModalImage();
    });

    modalNext.addEventListener('click', (e) => {
      e.stopPropagation();
      currentModalIndex = (currentModalIndex + 1) % currentModalImages.length;
      renderModalImage();
    });

    modalClose.addEventListener('click', closeProjectModal);
    modalBackdrop.addEventListener('click', closeProjectModal);

    // Navegación con teclado (Escape, Flecha Izquierda y Derecha)
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') closeProjectModal();
      if (e.key === 'ArrowLeft') modalPrev.click();
      if (e.key === 'ArrowRight') modalNext.click();
    });
  }


    // 7. Sistema de Animaciones Sobrias al Scroll y Conteo de Métricas (Home)
  const animateElements = [
    { selector: '.metric-card', className: 'reveal-up', stagger: true },
    { selector: '.services .section-title', className: 'reveal-up', stagger: false },
    { selector: '.service-card', className: 'reveal-up', stagger: true },
    { selector: '.projects .section-title', className: 'reveal-up', stagger: false },
    { selector: '.project-card', className: 'reveal-up', stagger: true },
    { selector: '.slider-controls', className: 'reveal-up', stagger: false },
    { selector: '.contact-info', className: 'reveal-left', stagger: false },
    { selector: '.contact-form-container', className: 'reveal-right', stagger: false }
  ];

  // Asigna clases iniciales a los elementos existentes en la vista
  animateElements.forEach(({ selector, className, stagger }) => {
    const items = document.querySelectorAll(selector);
    items.forEach((el, index) => {
      el.classList.add(className);
      if (stagger && index < 3) {
        el.classList.add(`delay-${index + 1}`);
      }
    });
  });

  // Función para animar los números (+10, 100%, 100%)
  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const rawText = el.textContent.trim();
    const prefix = rawText.startsWith('+') ? '+' : '';
    const suffix = rawText.endsWith('%') ? '%' : '';
    const target = parseInt(rawText.replace(/\D/g, ''), 10);

    if (isNaN(target)) return;

    const duration = 1200; // 1.2 segundos
    const startTime = performance.now();

    function updateNumber(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Desaceleración suave (easeOutQuart)
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      const currentVal = Math.round(easeProgress * target);

      el.textContent = `${prefix}${currentVal}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(updateNumber);
      } else {
        el.textContent = rawText; // Asegura valor final exacto
      }
    }

    requestAnimationFrame(updateNumber);
  }

  // Observador de intersección para disparar animaciones al bajar
  const scrollObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');

          // Si es una tarjeta de métrica, activa también el conteo numérico
          if (entry.target.classList.contains('metric-card')) {
            const numberEl = entry.target.querySelector('.metric-number');
            if (numberEl) animateCounter(numberEl);
          }

          observer.unobserve(entry.target); // Solo se anima una vez para mantener sobriedad
        }
      });
    },
    {
      threshold: 0.16, // Se activa cuando el 16% del elemento es visible
      rootMargin: '0px 0px -40px 0px'
    }
  );

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) => {
    scrollObserver.observe(el);
  });

  