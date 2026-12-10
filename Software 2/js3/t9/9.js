function even(numbers) {
  const result = [];
  for (const number of numbers) {
    if (number % 2 === 0) result.push(number);
  }
  return result;
}
const numbers = [2, 7, 4];
const evens = even(numbers);
console.log(numbers);
console.log(evens);
