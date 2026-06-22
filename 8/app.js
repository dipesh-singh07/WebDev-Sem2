const express = require("express");
const app = express();
const port = 3000;
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({extended : true}));

app.get("/",(req,res)=>{
    res.send("home page...");
})

app.post("/register",(req,res)=>{
    console.log(req.body);
    fs.appendFileSync("data.json",req.body())
    res.send("user registration completed...");
})

app.listen(port,()=>{
    console.log(`server is running at port no ${port}`);
})