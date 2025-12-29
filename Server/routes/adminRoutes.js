const express = require("express");
const router = express.Router();
const authorizeRoles = require("../middleware/roleMiddleware");

// Admin-only route
router.get("/dashboard", authorizeRoles(["admin"]), (req, res) => {
  res.json({
    message: "Welcome Admin",
    admin: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email
    }
  });
});

module.exports = router;
