// const { log } = require("console");
const express = require("express");
const app = express();

// middle ware has 4 callback error is not mandatory callbacks are (err,req,res,next)
app.use((req,res,next)=>{
    let out = `url=${req.url} and address is ${req.ip}`
    console.log(out);
    next();
})

app.use((req,res,next)=>{
    console.log("middleware 1 for mobile auth")
    //authentication
    let auth = true;
    if(!auth){
        res.send("auth failed .... try again");
    }
    else{
        next();
    }
    // res.send("auth failed ...! Try again !")

    //next()
})

app.use((req,res,next)=>{
    console.log("middleware 2 for mobile auth")
    let auth = true;
    if(!auth)res.send("mobile auth failed .. try again");
    else next();
})

app.post("/details",(req,res)=>{
    console.log("details wala route");
    console.log(req.body);

    res.send("data saved .....")
})

app.get("/",(req,res)=>{
    res.send("home page ...")
})

app.get("/about", (req,res) => {
    res.send("home page !")
})

app.use((req,res,next)=>{
    res.send(`404 not found`);
})

app.listen(3000,()=>{
    console.log(`server is running at 3000`);
    
})
