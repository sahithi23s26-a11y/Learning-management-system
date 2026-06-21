const express = require("express");
const router = express.Router();
const Quiz = require("../models/Quiz");

// Add Single Question or Multiple Questions
router.post("/", async (req, res) => {
  try {
    if (Array.isArray(req.body)) {
      const questions = await Quiz.insertMany(req.body);

      return res.status(201).json({
        message: "Questions Added Successfully",
        count: questions.length
      });
    }

    const quiz = new Quiz(req.body);
    await quiz.save();

    res.status(201).json({
      message: "Question Added Successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

// Get All Questions
router.get("/", async (req, res) => {
  try {
    const questions = await Quiz.find();

    res.status(200).json(questions);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;