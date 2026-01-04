const express = require("express");
const router = express.Router();

const Course = require("../models/Course");
const authenticateUser = require("../middleware/authenticateUser");
const authorizeRoles = require("../middleware/roleMiddleware");
const CourseAccessRequest = require("../models/CourseAccessRequest");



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
// LEARNER: REQUEST COURSE ACCESS
// ==============================
router.post(
  "/:id/request-access",
  authenticateUser,
  authorizeRoles(["learner"]),
  async (req, res) => {
    try {
      const courseId = req.params.id;
      const learnerId = req.user._id; // set by authenticateUser
      const { note } = req.body;

      // Ensure course exists and is published (public request)
      const course = await Course.findById(courseId);
      if (!course) return res.status(404).json({ message: "Course not found" });

      if (course.status !== "published") {
        return res.status(400).json({ message: "Course is not available for requests" });
      }

      const request = await CourseAccessRequest.create({
        course: courseId,
        learner: learnerId,
        status: "pending",
        note: note || ""
      });

      res.status(201).json({ message: "Access request submitted", request });
    } catch (error) {
      // Handle duplicate request (unique index)
      if (error.code === 11000) {
        return res.status(400).json({ message: "You already requested access to this course" });
      }
      console.error("Request access error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

// ==============================
// ADMIN/FACULTY: VIEW ACCESS REQUESTS
// ==============================
router.get(
  "/access-requests",
  authenticateUser,
  authorizeRoles(["admin", "faculty"]),
  async (req, res) => {
    try {
      const { status = "pending" } = req.query;

      const requests = await CourseAccessRequest.find({ status })
        .populate("course", "title instructor status")
        .populate("learner", "name email role")
        .sort({ createdAt: -1 });

      res.status(200).json(requests);
    } catch (error) {
      console.error("Fetch requests error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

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
// ==============================
// ADMIN/FACULTY: APPROVE/DENY REQUEST
// ==============================
router.put(
  "/access-requests/:requestId",
  authenticateUser,
  authorizeRoles(["admin", "faculty"]),
  async (req, res) => {
    try {
      const { requestId } = req.params;
      const { status } = req.body;

      if (!["approved", "denied"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      const updated = await CourseAccessRequest.findByIdAndUpdate(
        requestId,
        { status },
        { new: true }
      )
        .populate("course", "title instructor status")
        .populate("learner", "name email role");

      if (!updated) return res.status(404).json({ message: "Request not found" });

      res.status(200).json({ message: `Request ${status}`, request: updated });
    } catch (error) {
      console.error("Update request error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);


module.exports = router;
