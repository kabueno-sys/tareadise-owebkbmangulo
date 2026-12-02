document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form');
  const emailInput = document.getElementById('email');
  const mensaje = document.getElementById('mensaje');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (emailInput.value.includes('@')) {
      mensaje.style.color = '#4ade80';
      mensaje.textContent = '¡Gracias! Nos pondremos en contacto contigo pronto.';
      emailInput.value = '';
    } else {
      mensaje.style.color = '#f87171';
      mensaje.textContent = 'Por favor ingresa un correo válido.';
    }
  });
});