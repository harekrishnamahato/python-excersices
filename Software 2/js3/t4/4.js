const numbers = [];
let number = Number(prompt('Enter a number or 0 to stop'));
while (number !== 0) {
  if (Number.isFinite(number)) numbers.push(number);
  number = Number(prompt('Enter a number or 0 to stop'));
}
numbers.sort((a, b) => b - a);
console.log(numbers);
