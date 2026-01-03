const User = require("../models/User");

const authenticateUser = async (req, res, next) => {
  // Allow CORS preflight
  if (req.method === "OPTIONS") {
    return next();
  }

  try {
    const userId = req.headers.userid;

    if (!userId) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth error:", error);
    res.status(500).json({ message: "Authentication failed" });
  }
};

module.exports = authenticateUser;
