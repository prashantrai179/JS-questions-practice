checkPrime = (number) =>{
    let isPrime = true;
    if(number === 1 && number < 1){
        // prime number - not divisible by other number
        // 1 and negative number
        return `Number is not prime hgjl`;
    }
    else{
        // go from to up to number / 2
        for (let i = 2; i <= number/2; i++) {
            if(number % i === 0)
            isPrime = false;
        }
        if(isPrime)
            return `Number is Prime`;
        else
            return `Number is Not Prime`;
    }
}
console.log(checkPrime(97));