// If height is not provided, it uses width (square)
function calculateArea(width, height = width) {
    return width * height;
}

console.log(calculateArea(5, 10)); // Output: 50
console.log(calculateArea(5));     // Output: 25
