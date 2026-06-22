const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");


mongoose.connect("mongodb+srv://dipeshnrsinghraj_db_user:Dipeshraj_07@cluster0.ygkjgtc.mongodb.net/")
    .then(()=>{
        console.log("mongodDB is connected to Atlas");
    })
    .catch((err)=>{
        console.log(err);
    })

const studentSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minlength:3
    },
    age:{
        type:String,
        min:18,
        required:false
    },
    email:{
        type:String,
        minlength:6,
        required:true
    }
})

const Student = mongoose.model("Student",studentSchema);

app.get("/",(req,res)=>{
    res.render("home.ejs");
})

app.get("/getdata",async (req,res)=>{
    try{
        let allstudent = await Student.find();
        console.log(allstudent);

        res.render("student.ejs",{allstudent})
    }
    catch(error){
        res.send(error);
    }
})

app.get("/delete/:userid",async(req,res)=>{
    console.log(req.params.userid);
    let deldata = await Student.findByIdAndDelete(req.params.userid);

    res.redirect("/getdata");
})

app.get("/edit/:userid",async(req,res)=>{
    let data = await Student.findById(req.params.userid);
    res.render("edit.ejs",{data});
})

app.post("/update/:userid",async(req,res)=>{
    let data = await Student.findByIdAndUpdate(req.params.userid,req.body,{new:true});
    res.redirect("/getdata");
})

app.get("/insertdata",(req,res)=>{
    res.render("form.ejs");
});

app.post("/createdata",async(req,res)=>{

    let data = await Student.create(req.body);
    console.log(data);
    res.redirect("/getdata");
})

app.listen(3000,()=>{
    console.log("Server is running on Port 3000");
})