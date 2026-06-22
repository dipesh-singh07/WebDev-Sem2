const express = require("express");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const logger = require("./middleware/logger");
const authHandler = require("./middleware/authhandler");

const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.set("view engine","ejs");

app.use(logger);
app.use(authHandler);
app.use("/",studentRoutes);


app.listen(3000,()=>{
    console.log("Server is running on port 3000")
})