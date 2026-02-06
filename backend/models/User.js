import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    email: String,
    password: String, // ⚠️ Plain password (easy for now)
    role: {
      type: String,
      enum: ["admin", "trainer", "learner"],
      default: "learner"
    },
    active: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
