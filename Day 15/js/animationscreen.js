document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.fade-in, .slide-up, .slide-left, .slide-right, .pop-in');

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate'); // activa animación
        obs.unobserve(entry.target);          // opcional: deja de observar para que no vuelva a dispararse
      }
    });
  }, {
    threshold: 0.1 // 10% visible para activar
  });

  elements.forEach(el => observer.observe(el));
});
