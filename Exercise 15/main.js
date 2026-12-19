const people = [
    { name: "Alice", age: 25, city: "Wonderland" },
    { name: "Ahmed", age: 30, city: "Hargeisa" },
    { name: "Abdi", age: 24, city: "Somaliland" }
];

for (const person of people) {
    for (const key in person) {
        console.log(key + ": " + person[key]);
    }
    console.log("----------");
}