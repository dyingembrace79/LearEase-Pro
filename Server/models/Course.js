const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    instructor: {
      type: String,
      required: true
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft"
    }
  },
  {
    timestamps: true
  }
);

// Prevent model overwrite error
module.exports =
  mongoose.models.Course || mongoose.model("Course", courseSchema);
