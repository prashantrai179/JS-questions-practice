
let a = 10 , b = 20;
console.log(`Before swapping : a = ${a} and b = ${b}`);

//temporary varirable

// let temp = a;
// a = b;
// b = temp;

// console.log(`After swapping : a = ${a} and b = ${b}`)

// destructureing

[a,b] = [b, a];
 console.log(`After swapping : a = ${a} and b = ${b}`);