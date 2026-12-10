const year = Number(prompt('Enter a year'));
const leap = year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0);
document.querySelector('#result').textContent = year + (leap ? ' is a leap year.' : ' is not a leap year.');
