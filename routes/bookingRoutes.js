const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { parentOnly } = require("../middleware/roleMiddleware");

const { createBooking } = require("../controllers/bookingController");

router.post("/", protect, parentOnly, createBooking);

module.exports = router;