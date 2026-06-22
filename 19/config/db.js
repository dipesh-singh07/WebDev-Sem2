const mongoose = require("mongoose");

const connectDB = async()=>{
    try{
        await mongoose.connect("mongodb+srv://dipeshnrsinghraj_db_user:Dipeshraj_07@cluster0.ygkjgtc.mongodb.net/")
        console.log("Database connected");
    }catch(err){
        console.log(err);
    }
}

module.exports = connectDB;