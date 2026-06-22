const express = require("express");
const app = express();

app.set("view engine","ejs");

let dipesh = {
    name:"Dipesh Singh",
    roll:30,
    age:20
}

let color = "red";

let flag =5 ;

app.get("/",(req,res)=>{
    // res.send("Home Page....")
    res.render("user",{dipesh,color,flag});
})


app.listen(3000,()=>{
    console.log("server is running at 3000");
})