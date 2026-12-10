const count = Number(prompt('How many participants?'));
const names = [];
for (let i = 1; i <= count; i++) {
  const name = prompt('Name of participant ' + i);
  if (name) names.push(name);
}
names.sort((a, b) => a.localeCompare(b));
for (const name of names) {
  const item = document.createElement('li');
  item.textContent = name;
  document.querySelector('#result').appendChild(item);
}
