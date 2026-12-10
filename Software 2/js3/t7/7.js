function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}
const sides = Number(prompt('How many sides does the die have?'));
if (!Number.isSafeInteger(sides) || sides < 1) {
  document.querySelector('#message').textContent = 'Enter a positive whole number.';
} else {
  let roll;
  do {
    roll = rollDie(sides);
    const item = document.createElement('li');
    item.textContent = roll;
    document.querySelector('#result').appendChild(item);
  } while (roll !== sides);
}
