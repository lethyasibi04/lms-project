import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    title: String,
    trainerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    published: {
      type: Boolean,
      default: false
    },
    // Optional rich content stored on course record
    courseContent: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

export default mongoose.models.Course ||
  mongoose.model("Course", courseSchema);