const number = Number(prompt('Enter an integer'));
let prime = Number.isInteger(number) && number >= 2;
for (let divisor = 2; divisor * divisor <= number; divisor++) {
  if (number % divisor === 0) {
    prime = false;
    break;
  }
}
document.querySelector('#result').textContent = number + (prime ? ' is prime.' : ' is not prime.');
