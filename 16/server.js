const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.set("view engine","ejs");

mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
.then(()=>{
    console.log("mongoDB local wala connected...");
})
.catch((err)=>{
    console.log("error aa gya bhai thik se connect kar le",err);
})

//schema of students
const studentSchema = new mongoose.Schema({
    name:"String",
    age:Number,
    course:"String"
})

const student = mongoose.model("students",studentSchema);

app.get("/",async (req, res)=>{
    //async task. await...
    let allstudent = await student.find();//async task

    let obj = {
        "name":"Parth",
        age : 20
    }
    // res.send("home page");
    // res.send(obj);
    // res.send(allstudent);
    res.render("students.ejs",{allstudent});
})

app.listen(3000,()=>{
    console.log("prt 3000 running");
})