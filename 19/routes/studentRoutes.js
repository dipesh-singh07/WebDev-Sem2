const express = require("express");
const router = express.Router();

const studentControllers = require("../controllers/studentControllers.js");


router.get("/",studentControllers.home);

router.get("/getdata",studentControllers.getStudents);

router.get("/insertdata", studentControllers.insertPage);

router.post("/createdata", studentControllers.createStudent);

router.get("/edit/:userid", studentControllers.editPage);

router.post("/update/:userid",studentControllers.updateStudent);

router.get("/delete/:id", studentControllers.deleteStudent);

module.exports = router;