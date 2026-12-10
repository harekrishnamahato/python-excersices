const start = Number(prompt('Start year'));
const end = Number(prompt('End year'));
for (let year = start; year <= end; year++) {
  if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
    const item = document.createElement('li');
    item.textContent = year;
    document.querySelector('#result').appendChild(item);
  }
}
