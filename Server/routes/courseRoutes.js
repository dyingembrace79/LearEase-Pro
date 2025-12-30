const express = require("express");
const router = express.Router();
const Course = require("../models/Course");
const authorizeRoles = require("../middleware/roleMiddleware");

// Admin: Create a course
router.post("/", authorizeRoles(["admin"]), async (req, res) => {
  try {
    const { title, description, instructor, status } = req.body;

    if (!title || !description || !instructor) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const course = new Course({
      title,
      description,
      instructor,
      status
    });

    await course.save();

    res.status(201).json({
      message: "Course created successfully",
      course
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
// Public: View published courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find({ status: "published" });
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
