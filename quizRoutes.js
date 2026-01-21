const express = require("express");
const router = express.Router();
const Question = require("../models/Question");
const Score = require("../models/Score");

// Get questions by language
router.get("/questions/:language", async (req, res) => {
  try {
    const lang = req.params.language;
    const questions = await Question.find({ language: lang });
    res.json(questions);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Save score
router.post("/score", async (req, res) => {
  try {
    const { username, language, score } = req.body;
    if (!username || !language || score === undefined) {
      return res.status(400).json({ message: "Invalid data" });
    }
    const newScore = new Score({ username, language, score });
    await newScore.save();
    res.json({ message: "Score saved" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get leaderboard - top 10 by score desc
router.get("/leaderboard", async (req, res) => {
  try {
    const scores = await Score.find()
      .sort({ score: -1, createdAt: 1 })
      .limit(10)
      .select("username score language");
    res.json(scores);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
