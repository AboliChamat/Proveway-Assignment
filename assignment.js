const radios = document.querySelectorAll('input[name="unit"]');
const total = document.getElementById('total');

radios.forEach(radio => {
  radio.addEventListener('change', () => {
    const price = radio.getAttribute('data-price');
    total.textContent = `$${price}.00 USD`;
  });
});
