const assert = require("assert");

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => a / b;

assert.strictEqual(add(10, 5), 15);
assert.strictEqual(subtract(10, 5), 5);
assert.strictEqual(multiply(10, 5), 50);
assert.strictEqual(divide(10, 5), 2);

console.log("All test cases passed!");
