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

  // 6. Simulador de Chat Flotante WhatsApp
  const waFloatBtn = document.getElementById('wa-float-btn');
  const waChatBox = document.getElementById('wa-chat-box');
  const waCloseBtn = document.getElementById('wa-close-btn');
  const waChatBody = document.getElementById('wa-chat-body');
  const waQuickReplies = document.getElementById('wa-quick-replies');
  const waInputForm = document.getElementById('wa-input-form');
  const waUserInput = document.getElementById('wa-user-input');
  const waDirectBtn = document.getElementById('wa-direct-btn');
  const waNotif = document.querySelector('.wa-badge-notif');

  // Número oficial de LPZ Construcciones (formato internacional sin +)
  const lpzPhone = '573044337040';

  function updateWhatsAppLink(customMessage) {
    if (!waDirectBtn) return;
    const encoded = encodeURIComponent(customMessage);
    waDirectBtn.href = `https://wa.me/${lpzPhone}?text=${encoded}`;
  }

  function appendChatMessage(text, sender = 'user') {
    const msgDiv = document.createElement('div');
    msgDiv.className = `wa-msg ${sender === 'user' ? 'wa-msg-user' : 'wa-msg-bot'}`;
    msgDiv.innerHTML = `<p>${text}</p>`;
    waChatBody.appendChild(msgDiv);
    waChatBody.scrollTop = waChatBody.scrollHeight;
  }

  function simulateBotReply(userText) {
    // Actualiza el enlace directo de WhatsApp con lo que escribió o eligió el usuario
    updateWhatsAppLink(userText);

    setTimeout(() => {
      appendChatMessage(
        '¡Excelente! Un ingeniero asesor de <strong>LPZ Construcciones</strong> ya tiene lista tu consulta. Haz clic en el botón verde de abajo para continuar la conversación directamente en WhatsApp 👇',
        'bot'
      );
      if (waDirectBtn) {
        waDirectBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Continuar en WhatsApp ahora';
      }
    }, 450);
  }

  if (waFloatBtn && waChatBox) {
    waFloatBtn.addEventListener('click', () => {
      const isOpen = waChatBox.classList.toggle('open');
      waChatBox.setAttribute('aria-hidden', !isOpen);
      if (isOpen && waNotif) {
        waNotif.style.display = 'none'; // Oculta el globo "1" al abrir
      }
    });

    if (waCloseBtn) {
      waCloseBtn.addEventListener('click', () => {
        waChatBox.classList.remove('open');
        waChatBox.setAttribute('aria-hidden', 'true');
      });
    }

    // Manejo de clics en las opciones rápidas
    if (waQuickReplies) {
      waQuickReplies.querySelectorAll('.wa-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const selectedTopic = chip.getAttribute('data-topic');
          appendChatMessage(chip.textContent.trim(), 'user');
          waQuickReplies.style.display = 'none';
          simulateBotReply(selectedTopic);
        });
      });
    }

    // Manejo de mensaje escrito manualmente por el usuario
    if (waInputForm && waUserInput) {
      waInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = waUserInput.value.trim();
        if (!text) return;

        appendChatMessage(text, 'user');
        waUserInput.value = '';
        if (waQuickReplies) waQuickReplies.style.display = 'none';
        simulateBotReply(`Hola LPZ Construcciones, ${text}`);
      });
    }
  }

  