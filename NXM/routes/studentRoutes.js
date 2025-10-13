

const express = require("express");
const Student = require("../models/Student")

const router = express.Router();



//get all students

router.get("/", async function(request, response){
    const students = await Student.find();
    response.json({message:"student data", data: students})
    // response.json({message:"all student data"})
});

router.post("/", async function(request, response){

    const student = new Student(request.body);
    
    await student.save(); // saves the data;
    response.json({message:"new student has been added"})

})

module.exports = router;