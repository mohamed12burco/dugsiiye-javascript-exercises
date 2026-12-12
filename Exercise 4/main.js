// 1. Function Basics
function add(a, b) {
    return a + b;
}

console.log(add(8, 12));  // Output: 20
console.log(add(14, 16)); // Output: 30


// 2. Function Expressions
const addExpression = function(a, b) {
    return a + b;
};

console.log(addExpression(5, 10));  // Output: 15
console.log(addExpression(20, 30)); // Output: 50


// 3. Arrow Functions
const addArrow = (a, b) => a + b;

console.log(addArrow(8, 12));  // Output: 20
console.log(addArrow(14, 16)); // Output: 30


// 4. Global Scope
let globalVariable = "I am global";

function showGlobal() {
    console.log(globalVariable);
}

showGlobal();
console.log(globalVariable);


// 5. Local Scope
function showLocal() {
    let localVariable = "I am local";
    console.log(localVariable);
}

showLocal();


// 6. Block Scope
{
    let blockVariable = "I am block scoped";
    console.log(blockVariable);
}