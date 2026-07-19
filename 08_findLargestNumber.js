findLargest = (num1, num2, num3) => {
    if(num1 >= num2 && num1 >= num3){
        return `${num1} is largest`;
    }
    else if (num2 >= num1 && num2 >= num3)
        return `${num2} is largest`;

    // else (num3 >= num1 && num3 >= num2)
        return`${num3} is largest`;
}
console.log(findLargest(765,78436543,341154));
console.log(Math.max(586,453,235,53,45326,76433))   // this math.max individual can be used