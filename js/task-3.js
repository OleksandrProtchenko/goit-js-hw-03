function filterArray(numbers = [], value = Number) {
  const filteredNumbers = [];
  /* Варіант 1 */
  /* for (let i = 0; i < numbers.length; i += 1) {
    numbers[i] <= value ? null : filteredNumbers.push(numbers[i]);
    } */

  /* Варіант 2 */
  /* for (let i = 0; i < numbers.length; i += 1) {
    if (numbers[i] <= value) {
      continue;
    }
    filteredNumbers.push(numbers[i]);
  } */

  /* Варіант 3 */
  /* for (const number of numbers) {
    if (number <= value) {
      continue;
    }
    filteredNumbers.push(number);
  } */

  /* Варіант 4 */
  for (const number of numbers) {
    number <= value ? null : filteredNumbers.push(number);
  }
  return filteredNumbers;
}

console.log("--- Task 3 ---");
console.log(filterArray([1, 2, 3, 4, 5], 3)); // [4, 5]
console.log(filterArray([1, 2, 3, 4, 5], 4)); // [5]
console.log(filterArray([1, 2, 3, 4, 5], 5)); // []
console.log(filterArray([12, 24, 8, 41, 76], 38)); // [41, 76]
console.log(filterArray([12, 24, 8, 41, 76], 20)); // [24, 41, 76]
