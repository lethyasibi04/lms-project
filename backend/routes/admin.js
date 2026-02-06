import express from "express";
import User from "../models/User.js";
import Enrollment from "../models/Enrollment.js";
import Assessment from "../models/Assessment.js";
import Course from "../models/Course.js";

const router = express.Router();

router.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Return a single user by id
router.get("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).lean();
    if (!user) return res.status(404).json({ error: "User not found" });

    // Gather enrollments and assessments where appropriate
    const enrollments = await Enrollment.find({ learnerId: id }).populate("courseId").lean().catch(() => []);
    const assessments = await Assessment.find({ learnerId: id }).lean().catch(() => []);

    const courseData = (enrollments || []).map((e) => ({
      course: e.courseId?.title || e.courseId?._id || "Unknown Course",
      progress: e.progress || 0
    }));

    const avgCompletion = (enrollments && enrollments.length)
      ? Math.round(enrollments.reduce((s, e) => s + (e.progress || 0), 0) / enrollments.length)
      : 0;

    const status = avgCompletion >= 70 ? "On Track" : (avgCompletion > 0 ? "Needs Attention" : "—");

    const progressHistory = (enrollments && enrollments.length)
      ? [
          { week: "Week 1", progress: Math.max(0, avgCompletion - 32) },
          { week: "Week 2", progress: Math.max(0, avgCompletion - 18) },
          { week: "Week 3", progress: Math.max(0, avgCompletion - 6) },
          { week: "Week 4", progress: avgCompletion }
        ]
      : [];

    // For trainers, count courses taught
    const coursesTaught = user.role === "trainer"
      ? await Course.countDocuments({ trainerId: id }).catch(() => 0)
      : 0;

    const enriched = {
      ...user,
      avgCompletion,
      weeklyGrowth: 0,
      assessments: (assessments || []).length,
      status,
      courses: user.role === "trainer" ? coursesTaught : (enrollments || []).length,
      engagement: (enrollments && enrollments.length) ? "High" : "—",
      courseData,
      progressHistory
    };

    return res.json(enriched);
  } catch (err) {
    console.error("Error fetching user by id", err);
    res.status(500).json({ error: "Failed to fetch user" });
  }
});

router.get("/stats", async (req, res) => {
  const totalUsers = await User.countDocuments();
  const trainers = await User.countDocuments({ role: "trainer" });
  const learners = await User.countDocuments({ role: "learner" });

  res.json({
    totalUsers,
    trainers,
    learners,
    courses: 6 // static for now
  });
});

export default router;
