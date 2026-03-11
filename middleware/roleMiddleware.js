const parentOnly = (req, res, next) => {

  if (req.user.role !== "parent") {
    return res.status(403).json({ message: "Parent access only" });
  }

  next();
};

const mentorOnly = (req, res, next) => {

  if (req.user.role !== "mentor") {
    return res.status(403).json({ message: "Mentor access only" });
  }

  next();
};

module.exports = {
  parentOnly,
  mentorOnly
};