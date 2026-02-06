import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema(
  {
    learnerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true
    },
    progress: {
      type: Number,
      default: 0
    },
    completed: {
      type: Boolean,
      default: false
    },
    completedLessons: {
      type: [String],
      default: []
    },
    assessmentResult: {
      score: Number,
      passed: Boolean,
      date: String
    },
    lastActivity: Date,
    timeSpentHrs: {
      type: Number,
      default: 0
    },
    certificateId: {
      type: String,
      default: null,
      unique: true,
      sparse: true
    }
  },
  { timestamps: true }
);

export default mongoose.models.Enrollment ||
  mongoose.model("Enrollment", enrollmentSchema);