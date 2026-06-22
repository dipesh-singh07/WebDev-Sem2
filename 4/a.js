const fs = require('fs');
// let result = fs.readFileSync('a.txt',"utf8");
// console.log(result);

//async -> non-blocking operations
fs.readFile('a.txt',"utf8",(error,data)=>{
    if(error){
        throw error;
    }
    else {
        console.log(data);
    }
});

console.log("hello 2");