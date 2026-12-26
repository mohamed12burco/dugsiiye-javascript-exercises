// 1. filter(): keep only the even numbers
const numbers = [10, 15, 20, 25, 30];
const evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [10, 20, 30]

// 2. reduce(): multiply all the numbers together
const values = [1, 2, 3, 4, 5];
const product = values.reduce((total, num) => total * num, 1);
console.log(product); // Output: 120
