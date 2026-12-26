// 1. Spread operator: combine two arrays
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined); // Output: [1, 2, 3, 4, 5, 6]

// 2. Rest parameter: multiply any number of arguments
function multiply(...numbers) {
    return numbers.reduce((total, num) => total * num, 1);
}

console.log(multiply(2, 3));       // Output: 6
console.log(multiply(1, 2, 3, 4)); // Output: 24
