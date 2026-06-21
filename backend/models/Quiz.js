const mongoose = require("mongoose");

const QuizSchema = new mongoose.Schema({
  courseName: String,
  question: String,
  option1: String,
  option2: String,
  option3: String,
  option4: String,
  answer: String
});

module.exports = mongoose.model("Quiz", QuizSchema);