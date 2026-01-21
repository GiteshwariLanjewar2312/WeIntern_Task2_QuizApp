const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const Result = require("../models/Result");

// GET QUESTIONS
router.get("/questions", async (req, res) => {
  try {
    const questions = await Question.aggregate([{ $sample: { size: 10 } }]);
    res.json(questions);
  } catch {
    res.status(500).json({ message: "Failed to load questions" });
  }
});

// ✅ SUBMIT RESULT
router.post("/submit", async (req, res) => {
  try {
    const { username, score, total } = req.body;

    const result = new Result({ username, score, total });
    await result.save();

    res.json({ message: "Result saved successfully" });
  } catch {
    res.status(500).json({ message: "Failed to save result" });
  }
});

module.exports = router;
