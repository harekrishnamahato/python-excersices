function rollDie() {
  return Math.floor(Math.random() * 6) + 1;
}
let roll;
do {
  roll = rollDie();
  const item = document.createElement('li');
  item.textContent = roll;
  document.querySelector('#result').appendChild(item);
} while (roll !== 6);
