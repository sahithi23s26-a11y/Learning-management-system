const mongoose = require("mongoose");

const CourseSchema = new mongoose.Schema({
  courseName: String,
  description: String,
  videoUrl: String
});

module.exports = mongoose.model("Course", CourseSchema);