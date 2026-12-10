document.querySelector('#start').addEventListener('click', () => {
  const input = document.querySelector('#calculation').value.trim();
  const parts = input.match(/^([+-]?\d+)\s*([+*/-])\s*([+-]?\d+)$/);
  const result = document.querySelector('#result');
  if (!parts) {
    result.textContent = 'Enter a calculation like 3+5.';
    return;
  }
  const a = Number(parts[1]);
  const b = Number(parts[3]);
  if (parts[2] === '+') result.textContent = a + b;
  if (parts[2] === '-') result.textContent = a - b;
  if (parts[2] === '*') result.textContent = a * b;
  if (parts[2] === '/') result.textContent = b === 0 ? 'Cannot divide by zero.' : a / b;
});
