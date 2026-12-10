const rolls = Number(prompt('How many dice rolls?'));
let total = 0;
for (let i = 0; i < rolls; i++) {
  total += Math.floor(Math.random() * 6) + 1;
}
document.querySelector('#result').textContent = 'Total: ' + total;
