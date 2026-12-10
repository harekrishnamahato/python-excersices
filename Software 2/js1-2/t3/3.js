const a = Number(prompt('Enter the first integer'));
const b = Number(prompt('Enter the second integer'));
const c = Number(prompt('Enter the third integer'));
const sum = a + b + c;
document.querySelector('#sum').textContent = 'Sum: ' + sum;
document.querySelector('#product').textContent = 'Product: ' + (a * b * c);
document.querySelector('#average').textContent = 'Average: ' + (sum / 3);
