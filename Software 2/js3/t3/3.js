const dogs = [];
for (let i = 1; i <= 6; i++) {
  const name = prompt('Name of dog ' + i);
  if (name) dogs.push(name);
}
dogs.sort((a, b) => b.localeCompare(a));
for (const dog of dogs) {
  const item = document.createElement('li');
  item.textContent = dog;
  document.querySelector('#result').appendChild(item);
}
