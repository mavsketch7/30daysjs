$(function() {
  const $section = $('.break');
  const $alien = $('#alien');

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  const speed = 0.1;
  let active = false; // solo activo cuando el ratón está dentro

  // aseguramos que el alien empiece oculto
  $alien.hide();

  // al entrar con el ratón → mostrar y activar animación
  $section.on('mouseenter', () => {
    active = true;
    $alien.fadeIn(150);
  });

  // al salir con el ratón → ocultar y detener movimiento
  $section.on('mouseleave', () => {
    active = false;
    $alien.fadeOut(150);
  });

  // al mover el ratón dentro → actualizar destino solo si está activo
  $section.on('mousemove', function(e) {
    if (!active) return;
    const rect = this.getBoundingClientRect();
    targetX = e.clientX - rect.left;
    targetY = e.clientY - rect.top;
  });

  // bucle de animación continua, pero solo mueve si está activo
  function animate() {
    if (active) {
      currentX += (targetX - currentX) * speed;
      currentY += (targetY - currentY) * speed;

      $alien.css({
        left: currentX + 'px',
        top: currentY + 'px'
      });
    }

    requestAnimationFrame(animate);
  }

  animate();
});
