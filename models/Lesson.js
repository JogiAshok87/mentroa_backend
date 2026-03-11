const mongoose = require("mongoose");

const lessonSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true
  },

  description: String,

  mentorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, { timestamps: true });

module.exports = mongoose.model("Lesson", lessonSchema);