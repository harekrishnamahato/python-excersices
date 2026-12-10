document.querySelector('#source').addEventListener('submit', event => {
  event.preventDefault();
  const first = document.querySelector('[name="firstname"]').value.trim();
  const last = document.querySelector('[name="lastname"]').value.trim();
  document.querySelector('#target').textContent = 'Your name is ' + first + ' ' + last;
});
