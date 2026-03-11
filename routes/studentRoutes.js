const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { parentOnly } = require("../middleware/roleMiddleware");

const {
  createStudent,
  getStudents
} = require("../controllers/studentController");

router.post("/", protect, parentOnly, createStudent);
router.get("/", protect, parentOnly, getStudents);

module.exports = router;