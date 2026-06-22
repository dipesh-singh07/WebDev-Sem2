const Student = require("../models/Student.js");

const studentController = {
    home:(req,res)=>{
        res.render("home");
    },

    getStudents: async(req,res)=>{
        const allstudent = await Student.find();
        res.render("students",{allstudent});
    },

    insertPage: async(req,res) =>{
        res.render("form");
    },

    createStudent: async(req,res) => {
        req.body.ip = req.ip;
        await Student.create(req.body);
        res.redirect("/getdata");
    },

    editPage: async (req,res) => {
        const data = await Student.findById(req.params.userid);
        res.render("edit", {data});
    },

    updateStudent: async (req,res) => {
        await Student.findByIdAndUpdate(req.params.userid, req.body,{
            new:true
        });

        res.redirect("/getdata");
    },

    deleteStudent: async(req,res) => {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect("/getdata");
    }
};

module.exports = studentController;