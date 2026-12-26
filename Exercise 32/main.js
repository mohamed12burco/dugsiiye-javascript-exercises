// querySelector: selects the first match
const title = document.querySelector("#title");
const info = document.querySelector(".info");

// querySelectorAll: selects all matches
const foods = document.querySelectorAll(".food");

console.log(title);
console.log(info);
console.log(foods);

foods.forEach(food => console.log(food.textContent));
// Output: Rice
// Output: Pasta
// Output: Fish
