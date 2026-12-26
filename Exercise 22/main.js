// 1. Template literals
const firstName = "Ahmed";
const lastName = "Ali";
const age = 22;
console.log(`My name is ${firstName} ${lastName} and I am ${age} years old.`);
// Output: My name is Ahmed Ali and I am 22 years old.

// 2. Array destructuring: get the first and third elements
const colors = ["red", "green", "blue"];
const [first, , third] = colors;
console.log(first); // Output: red
console.log(third); // Output: blue
