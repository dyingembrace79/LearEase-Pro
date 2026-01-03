const express = require("express");
const router = express.Router();

const Course = require("../models/Course");
const authenticateUser = require("../middleware/authenticateUser");
const authorizeRoles = require("../middleware/roleMiddleware");


// ==============================
// ADMIN: CREATE COURSE
// ==============================
router.post(
  "/",
  authenticateUser,
  authorizeRoles(["admin"]),
  async (req, res) => {
    try {
      const { title, description, instructor, status } = req.body;

      if (!title || !description || !instructor) {
        return res.status(400).json({ message: "All fields are required" });
      }

      const course = new Course({
        title,
        description,
        instructor,
        status: status || "draft"
      });

      await course.save();

      res.status(201).json({
        message: "Course created successfully",
        course
      });
    } catch (error) {
      console.error("Create course error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);


// ==============================
// PUBLIC: GET PUBLISHED COURSES
// ==============================
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find({ status: "published" });
    res.status(200).json(courses);
  } catch (error) {
    console.error("Fetch courses error:", error);
    res.status(500).json({ message: "Server error" });
  }
});


// ==============================
// ADMIN & FACULTY: UPDATE COURSE
// ==============================
router.put(
  "/:id",
  authenticateUser,
  authorizeRoles(["admin", "faculty"]),
  async (req, res) => {
    try {
      const { id } = req.params;

      const course = await Course.findByIdAndUpdate(
        id,
        req.body,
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
      console.error("Update course error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);


// ==============================
// ADMIN: DELETE COURSE
// ==============================
router.delete(
  "/:id",
  authenticateUser,
  authorizeRoles(["admin"]),
  async (req, res) => {
    try {
      const { id } = req.params;

      const course = await Course.findByIdAndDelete(id);

      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }

      res.status(200).json({ message: "Course deleted successfully" });
    } catch (error) {
      console.error("Delete course error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
