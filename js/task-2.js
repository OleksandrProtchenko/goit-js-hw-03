function makeArray(firstarray = [], secondarray = [], maxLength = Number) {
  /* Варіант 1 */
  /* const newArr = [];
  newArr.push(...firstarray, ...secondarray);
  if (newArr.length >= maxLength) {
    newArr.length = maxLength;
    return newArr;
  } */

  /* Варіант 2 */
  /* const newArr = new Array();
  newArr.push(...firstarray);
  newArr.push(...secondarray);
  newArr.length = maxLength;
  return newArr; */

  /* Варіант 3 */
  /* return firstarray.concat(secondarray).slice(0, maxLength); */

  /* Варіант 4 */
  const newArr = [...firstarray, ...secondarray];
  return newArr.slice(0, maxLength);
}

console.log("--- Task 2 ---");
console.log(makeArray(["Mango", "Poly"], ["Ajax", "Chelsea"], 3)); // ["Mango", "Poly", "Ajax"]
console.log(makeArray(["Mango", "Poly", "Houston"], ["Ajax", "Chelsea"], 4)); // ["Mango", "Poly", "Houston", "Ajax"]
console.log(makeArray(["Mango"], ["Ajax", "Chelsea", "Poly", "Houston"], 3)); // ["Mango", "Ajax", "Chelsea"]
console.log(makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus"], 2)); // ["Earth", "Jupiter"]
console.log(makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus"], 4)); // ["Earth", "Jupiter", "Neptune", "Uranus"]
console.log(makeArray(["Earth", "Jupiter"], ["Neptune", "Uranus", "Venus"], 0)); // []
