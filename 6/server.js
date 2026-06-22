const express = require("express");
const app = express();
const fs = require("fs");

// const data = require("./data.json");
// console.log(data);
// console.log(typeof(data));

const data = fs.readFileSync("data.txt","utf-8");
console.log(data);


app.use((req,res,next)=>{
    console.log(`${req.url} running middle 1`);
    next();
})

app.get("/",(req,res)=>{
    // res.send({
    //     "fname":"dipesh singh",
    //     "age":20
    // })
    res.send(data);
})

app.listen(3000,()=>{
    console.log("server is running at 3000");
})