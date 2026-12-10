const numbers = [];
while (true) {
  const answer = prompt('Enter a number');
  if (answer === null || answer.trim() === '') break;
  const number = Number(answer);
  if (!Number.isFinite(number)) continue;
  if (numbers.includes(number)) {
    alert('That number has already been given.');
    break;
  }
  numbers.push(number);
}
numbers.sort((a, b) => a - b);
console.log(numbers);
