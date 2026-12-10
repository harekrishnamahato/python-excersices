function concat(words) {
  let result = '';
  for (const word of words) result += word;
  return result;
}
const names = ['Johnny', 'DeeDee', 'Joey', 'Marky'];
document.querySelector('#result').textContent = concat(names);
