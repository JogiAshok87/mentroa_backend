const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { mentorOnly } = require("../middleware/roleMiddleware");

const { createLesson } = require("../controllers/lessonController");

router.post("/", protect, mentorOnly, createLesson);

module.exports = router;