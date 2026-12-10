document.querySelector('#start').addEventListener('click', () => {
  const first = document.querySelector('#num1').value.trim();
  const second = document.querySelector('#num2').value.trim();
  const a = Number(first);
  const b = Number(second);
  const operation = document.querySelector('#operation').value;
  const result = document.querySelector('#result');
  if (!first || !second || !Number.isFinite(a) || !Number.isFinite(b)) {
    result.textContent = 'Enter two numbers.';
    return;
  }
  if (operation === 'add') result.textContent = a + b;
  if (operation === 'sub') result.textContent = a - b;
  if (operation === 'multi') result.textContent = a * b;
  if (operation === 'div') result.textContent = b === 0 ? 'Cannot divide by zero.' : a / b;
});
