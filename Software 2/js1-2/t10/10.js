const dice = Number(prompt('Number of dice'));
const target = Number(prompt('Which sum?'));
const trials = 10000;
let hits = 0;
for (let i = 0; i < trials; i++) {
  let total = 0;
  for (let j = 0; j < dice; j++) {
    total += Math.floor(Math.random() * 6) + 1;
  }
  if (total === target) hits++;
}
const percent = (100 * hits / trials).toFixed(2);
document.querySelector('#result').textContent = 'Probability to get sum ' + target + ' with ' + dice + ' dice is ' + percent + '%';
