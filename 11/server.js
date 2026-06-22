const express = require("express")
const app = express();

app.get("./",(req,res)=>{
    res.json({
        "name":"Dipesh Singh",
        "college":"Mirai shcool og technology"
    })
})


app.listen(3000,()=>{
    console.log("server is running at 3000")
})