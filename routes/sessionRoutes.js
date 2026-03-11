const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createSession,
  getLessonSessions
} = require("../controllers/sessionController");

router.post("/", protect, createSession);
router.get("/lesson/:id", protect, getLessonSessions);

module.exports = router;