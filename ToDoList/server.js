const express = require("express");
const mongoose = require("mongoose");
const port = 3000;
const app = express();

//middleware
app.use(express.json());
app.use(express.urlencoded({extended:true})); //maintain form data
app.set("view engine","ejs");

//database connect
mongoose.connect("mongodb+srv://dipeshnrsinghraj_db_user:Dipeshraj_07@cluster0.ygkjgtc.mongodb.net/")
    .then(()=>{
        console.log("Atlas connected");
    })
    .catch((err)=>{
        console.log(err);
    })

//Design a schema
const todoSchema = new mongoose.Schema({
    message:{
        type:String,
        minlength:1,
        required:true
    }
})

//Model
const todo = mongoose.model("todo",todoSchema);

app.post("/google_keep",async(req,res)=>{
    try{
        console.log(req.body);
        let data = await todo.create(req.body);
        console.log(data);
        res.redirect("/createtodo");
    }
    catch(err){
        console.log("Error☠️");
        console.log(err);
        res.status(500).send("Error while creating todo");
    }
})

app.get("/delete/:id", async (req, res) => {
    try {
        await todo.findByIdAndDelete(req.params.id);
        res.redirect("/createtodo");
    }
    catch(err){
        console.log(err);
        res.status(500).send("Delete failed");
    }
});


app.get("/edit/:id", async (req, res) => {
    try {
        let task = await todo.findById(req.params.id);

        res.render("edit.ejs", { task });
    }
    catch(err){
        console.log(err);
        res.status(500).send("Edit failed");
    }
});


app.post("/update/:id", async (req, res) => {
    try {
        await todo.findByIdAndUpdate(
            req.params.id,
            {
                message: req.body.message
            }
        );

        res.redirect("/createtodo");
    }
    catch(err){
        console.log(err);
        res.status(500).send("Update failed");
    }
});


app.get("/createtodo",async(req,res)=>{
    let alltasks = await todo.find();
    console.log(alltasks);
    res.render("todo.ejs",{alltasks});
})

app.get("/",(req,res)=>{
    res.render("home.ejs")
})

app.listen(port,()=>{
    console.log(`server is running on ${port}`);
})