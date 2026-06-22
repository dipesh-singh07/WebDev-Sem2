// const mongoose = require("mongoose")
// console.log(mongoose)

// mongoose.connect("mongodb://127.0.0.1:27017/collegeDB")
//     .then(()=>{
//         console.log("database connection live");
//     })
//     .catch()

const express = require("express");
const mongoose = require("mongoose");

const app = express();

mongoose.connect("mongodb+srv://dipeshnrsinghraj_db_user:Dipeshraj_07@cluster0.ygkjgtc.mongodb.net/")
.then(()=>{
    console.log("Database Connected");
})
.catch((err)=>{
    console.log("Connection Error:",err);
});

app.get("/",(req,res)=>{
    console.log(req.params);
    res.json({
        name:"Dipesh Singh",
        college:"Mirai"
    })
});

app.listen(3000,()=>{
    console.log("Server running on port 3000")
})