const Booking = require("../models/Booking");

const createBooking = async (req, res) => {

  try {

    const { studentId, lessonId } = req.body;

    const booking = await Booking.create({
      studentId,
      lessonId,
      parentId: req.user._id
    });

    res.json(booking);

  } catch (error) {

    res.status(500).json({
      message: "Booking failed"
    });

  }
};

module.exports = {
  createBooking
};