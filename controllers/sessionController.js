const Session = require("../models/Session");

const createSession = async (req, res) => {

  try {

    const { lessonId, date, topic, summary } = req.body;

    const session = await Session.create({
      lessonId,
      date,
      topic,
      summary
    });

    res.json(session);

  } catch (error) {

    res.status(500).json({
      message: "Failed to create session"
    });

  }
};

const getLessonSessions = async (req, res) => {

  try {

    const sessions = await Session.find({
      lessonId: req.params.id
    });

    res.json(sessions);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch sessions"
    });

  }
};

module.exports = {
  createSession,
  getLessonSessions
};