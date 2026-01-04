const mongoose = require("mongoose");

const courseAccessRequestSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course", required: true },
    learner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["pending", "approved", "denied"],
      default: "pending",
      required: true
    },
    note: { type: String, default: "" } // optional learner message
  },
  { timestamps: true }
);

// Prevent duplicate requests for same learner+course
courseAccessRequestSchema.index({ course: 1, learner: 1 }, { unique: true });

module.exports = mongoose.model("CourseAccessRequest", courseAccessRequestSchema);
