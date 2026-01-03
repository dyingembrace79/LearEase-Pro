const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const User = require("../models/User");

const authenticateUser = require("../middleware/authenticateuser");
const authorizeRoles = require("../middleware/roleMiddleware");

// ADMIN ONLY: Create a user (faculty/learner)
router.post(
  "/users",
  authenticateUser,
  authorizeRoles(["admin"]),
  async (req, res) => {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password || !role) {
        return res.status(400).json({ message: "All fields are required" });
      }

      // Best practice: prevent creating admins through this endpoint
      const allowedRoles = ["learner", "faculty"];
      if (!allowedRoles.includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ message: "Email already in use" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const user = new User({
        name,
        email,
        password: hashedPassword,
        role
      });

      await user.save();

      res.status(201).json({
        message: "User created successfully",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (error) {
      console.error("Admin create user error:", error);
      res.status(500).json({ message: "Server error" });
    }
  }
);

module.exports = router;
