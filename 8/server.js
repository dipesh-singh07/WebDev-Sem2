const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");
// let i = 0;

app.use("/public",express.static("public"))
app.use("/assets",express.static("assets"));

app.use((req,res,next)=>{
    // i++;
    // const timeStamp = new Date();
    // // console.log(timeStamp);
    // const log = `client data = ${i}, ${req.url}, ${req.ip}  ${timeStamp} \n`;
    // fs.appendFileSync("log.txt",log,"utf-8");
    next();
})

app.get("/",(req,res)=>{
    res.send("Home Page...");
})

app.post("/register",(req,res)=>{
    res.send("user registeration completed...")
})

app.listen(port,()=>{
    console.log(`server is running at ${port}`);
})