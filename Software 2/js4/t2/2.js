const list = document.querySelector('#target');
for (const label of ['First item', 'Second item', 'Third item']) {
  const item = document.createElement('li');
  item.textContent = label;
  if (label === 'Second item') item.classList.add('my-item');
  list.appendChild(item);
}
