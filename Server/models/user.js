const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["admin", "faculty", "learner"],
      default: "learner"
    }
  },
  { timestamps: true }
);

resetPasswordTokenHash: { type: String }
resetPasswordExpires: { type: Date }


module.exports = mongoose.models.User || mongoose.model("User", userSchema);

