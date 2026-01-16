function slugify(title) {
  /* Варіант 1 */
  /* const lowerTitle = title.toLowerCase();
  const titleSplit = lowerTitle.split(" ");
  const slug = titleSplit.join("-");
  return slug; */

  /* Варіант 2 */
  return title.toLowerCase().split(" ").join("-");
}

console.log("--- Task 1 ---");
console.log(slugify("Arrays for beginners")); // "arrays-for-beginners"
console.log(slugify("English for developer")); // "english-for-developer"
console.log(slugify("Ten secrets of JavaScript")); // "ten-secrets-of-javascript"
console.log(slugify("How to become a JUNIOR developer in TWO WEEKS")); // "how-to-become-a-junior-developer-in-two-weeks"
