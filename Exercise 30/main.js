function operate(a, b, callback) {
    return callback(a, b);
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) {
        return "Cannot divide by zero!";
    }
    return a / b;
}

console.log("Multiplication:", operate(10, 2, multiply)); // Output: 20
console.log("Division:", operate(10, 2, divide));         // Output: 5
console.log("Division by zero:", operate(10, 0, divide)); // Output: Cannot divide by zero!
