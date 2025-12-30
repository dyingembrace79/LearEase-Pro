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

// Admin & Faculty: Update a course
router.put("/:id", authorizeRoles(["admin", "faculty"]), async (req, res) => {
  try {
    const courseId = req.params.id;
    const updates = req.body;

    const course = await Course.findByIdAndUpdate(
      courseId,
      updates,
      { new: true }
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({
      message: "Course updated successfully",
      course
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});


module.exports = router;
