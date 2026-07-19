const readline = require(`readline`)
const rl = readline.createInterface({
    input : process.stdin,
    output : process.stdout
})

rl.question(`What is your firstname - `, function(firstname){
    rl.question(`What is your lastname - `, function(lastname){
        console.log(`welcome -> ${firstname} ${lastname}`);
        rl.close();
    })
})