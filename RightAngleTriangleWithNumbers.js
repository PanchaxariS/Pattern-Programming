/*
For eg : n =5

1
12
123
1234
12345

*/

const prompt = require ("prompt-sync")();
let n = Number(prompt("Enter a Number "));

for(let i = 1; i <=n;i++){
    for(let j = 1; j<=i;j++){
        process.stdout.write(j+" ")
    }
    console.log()
}
