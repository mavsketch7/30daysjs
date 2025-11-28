

  document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
      const card = button.closest('.card');
      const codeBox = card.querySelector('.code-box');
      const span = button.querySelector('button');

      codeBox.classList.toggle('show');
      button.textContent = codeBox.classList.contains('show') ? '−' : '+';
    });
  });