const express = require("express");
const mongoose = require("mongoose");
const app = express();
const dotenv=require("dotenv");
dotenv.config();

const PORT = process.env.PORT;
console.log(PORT);






app.listen(3000,()=>{
    console.log("server is running");
})