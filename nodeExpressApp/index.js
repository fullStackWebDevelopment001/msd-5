const express = require("express");
const fs = require("fs");
const studentRouter = require("./routes/students")

const app = express();



app.use(express.json());




app.get("/home",function(request,response){
    response.send("this is home page")
});

app.use("/students", studentRouter)

app.listen(3000, ()=>{
    console.log("server is running on 3000 ")
})

