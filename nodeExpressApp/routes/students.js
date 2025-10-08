

const express = require("express");

const fs = require("fs");
const studentRouter = express.Router();

function readDb(){
   return  JSON.parse(fs.readFileSync("./db.json", "utf-8"));
}

function writeDb(data){
   fs.writeFileSync("./db.json", JSON.stringify(data));
}


//Get All students
studentRouter.get("/", (request,response)=>{
    const db = readDb();
    response.json(db.students);
})

// Post new Student

studentRouter.post("/", (request,response)=>{
    const db = readDb();
    const newStudent = {id: Date.now(), ...request.body};

    db.students.push(newStudent);
    writeDb(db);
    response.status(201).json(newStudent);

})


// delete  student --> id from query params

studentRouter.delete("/:id",(request,response)=>{
    const db = readDb();
    const id= parseInt(request.params.id);
    db.students = db.students.filter(element => element.id !== id);
    writeDb(db);
    response.json({message:"student is deleted",id})
})



//update the student

studentRouter.put("/:id", (request,response)=>{
    
    const db = readDb();
    const id = parseInt(request.params.id);
    let student = db.students.find(element=> element.id === id);

    if(!student) return response.status(404).json({error:"student not found"})

        db.students = db.students.map(element => (element.id ===id ? {...element, ...request.body}: element));

        writeDb(db);
        response.json({message:"student updated"});
})

module.exports = studentRouter;