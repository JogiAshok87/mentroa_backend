const Student = require("../models/Student");
const createStudent = async (req, res) => {
  try {
    const { name, age } = req.body;
    console.log("BODY:", req.body);
    console.log("USER:", req.user);

    const student = await Student.create({
      name,
      age,
      parentId: req.user._id
    });

    res.json(student);

  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Failed to create student" });
  }
};

const getStudents = async (req, res) => {
  try {
    const students = await Student.find({
      parentId: req.user._id
    });

    res.json(students);

  } catch (error) {
    res.status(500).json({ message: "Failed to fetch students" });
  }
};

module.exports = {
  createStudent,
  getStudents
};