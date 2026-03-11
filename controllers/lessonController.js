const Lesson = require("../models/Lesson");

const createLesson = async (req, res) => {

  try {

    const { title, description } = req.body;

    const lesson = await Lesson.create({
      title,
      description,
      mentorId: req.user._id
    });

    res.json(lesson);

  } catch (error) {

    res.status(500).json({
      message: "Failed to create lesson"
    });

  }
};

module.exports = {
  createLesson
};