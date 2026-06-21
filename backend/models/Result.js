const mongoose = require("mongoose");

const ResultSchema = new mongoose.Schema({
    studentName:String,
    score:Number
});

module.exports = mongoose.model("Result",ResultSchema);