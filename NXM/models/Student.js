
const mongoose = require("mongoose");

const studentScheme = new mongoose.Schema({
    name: String,
    age: Number,
    grade: Number,
});

module.exports =  mongoose.model("student", studentScheme);