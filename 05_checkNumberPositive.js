// function checkNumber(number){

// }
// checkNumber = (a, b) => a + b;          // Single-line arrow function
// console.log(checkNumber(10 , 20));

checkNumber = (number) => {
    if(number === 0){
        return 0;
    }
    else if(number < 0)
        return `Number is negitive`;
    else (number > 0)
        return `Number is positive`
}
console.log(checkNumber(0));
