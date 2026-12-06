// ==========================================================================
// WIDGET FLOTANTE DE WHATSAPP (GLOBAL)
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  const waFloatBtn = document.getElementById('wa-float-btn');
  const waChatBox = document.getElementById('wa-chat-box');
  const waCloseBtn = document.getElementById('wa-close-btn');
  const waNotif = document.querySelector('.wa-badge-notif');

  if (waFloatBtn && waChatBox) {
    waFloatBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = waChatBox.classList.toggle('open');
      waChatBox.setAttribute('aria-hidden', !isOpen);
      if (isOpen && waNotif) {
        waNotif.style.display = 'none';
      }
    });

    if (waCloseBtn) {
      waCloseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        waChatBox.classList.remove('open');
        waChatBox.setAttribute('aria-hidden', 'true');
      });
    }

    // Cierra el chat si el usuario hace clic fuera de él
    document.addEventListener('click', (e) => {
      if (!waChatBox.contains(e.target) && !waFloatBtn.contains(e.target)) {
        waChatBox.classList.remove('open');
        waChatBox.setAttribute('aria-hidden', 'true');
      }
    });
  }
});
