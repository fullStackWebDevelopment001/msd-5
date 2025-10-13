const express = require("express");
const mongoose = require("mongoose");


const studentRoutes = require("./routes/studentRoutes");
// const teacherRoutes = require("./routes/teacherRoutes");



const app = express(); //get , post, put/patch, delete()


app.use(express.json());


app.get("/home", (request,response)=>{
    response.send("this is home");
})


mongoose.connect('mongodb+srv://msd12:msd12@msd12.9bpn2de.mongodb.net/?retryWrites=true&w=majority&appName=msd12')
.then(()=> console.log("mongodb connected"))
.catch((error)=> console.log(error));


//Routes
app.use("/students", studentRoutes);
// app.use('/teachers', teacherRoutes);

app.listen(1234, ()=>{
    console.log("server is running on port 1234")
})


