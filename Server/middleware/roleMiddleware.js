const User = require("../models/User");

// Role-based authorization middleware
const authorizeRoles = (roles) => {
  return async (req, res, next) => {
    try {
      const userId = req.headers.userid;

      if (!userId) {
        return res.status(401).json({ message: "User ID missing" });
      }

      const user = await User.findById(userId);

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      if (!roles.includes(user.role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      // Attach user to request for later use
      req.user = user;
      next();
    } catch (error) {
      res.status(500).json({ message: "Server error" });
    }
  };
};

module.exports = authorizeRoles;
