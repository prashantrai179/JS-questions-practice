let a = 11, b = 22;
console.log(`Before swapping : a = ${a} and b = ${b}`);

// [a, b] = [b, a]  // destructuring

a = a + b  // 11 + 22 = 33
b = a - b  // 33 - 22 = 11
a = a - b  // 33 - 11 = 22

console.log(`After swapping : a = ${a} and b = ${b}`);