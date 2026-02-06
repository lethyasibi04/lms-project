import express from "express";
import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import Assessment from "../models/Assessment.js";
import { protect, learnerOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

/* GET LOGGED-IN LEARNER COURSES */
router.get("/courses", protect, learnerOnly, async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      learnerId: req.user._id
    }).populate({
      path: "courseId",
      populate: { path: "trainerId", select: "name" }
    });

    res.json(enrollments);
  } catch (error) {
    console.error("Failed to load courses", error);
    res.status(500).json({ message: "Failed to load courses" });
  }
});

/* GET COURSE DETAILS */
router.get("/course/:id", protect, learnerOnly, async (req, res) => {
  try {
    const enrollment = await Enrollment.findOne({
      learnerId: req.user._id,
      courseId: req.params.id
    }).populate({
      path: "courseId",
      populate: { path: "trainerId", select: "name" }
    });

    if (!enrollment) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(enrollment);
  } catch (error) {
    console.error("Error loading course", error);
    res.status(500).json({ message: "Error loading course" });
  }
});

/* PATCH COURSE PROGRESS (and certificate) */
router.patch("/course/:id/progress", protect, learnerOnly, async (req, res) => {
  try {
    const courseId = req.params.id;
    const updates = {};

    if (typeof req.body.progress === "number") updates.progress = req.body.progress;
    if (typeof req.body.completed === "boolean") updates.completed = req.body.completed;
    if (Array.isArray(req.body.completedLessons)) updates.completedLessons = req.body.completedLessons;
    if (req.body.assessmentResult) updates.assessmentResult = req.body.assessmentResult;
    if (req.body.lastActivity) updates.lastActivity = req.body.lastActivity;
    if (typeof req.body.timeSpentHrs === "number") updates.timeSpentHrs = req.body.timeSpentHrs;
    if (typeof req.body.certificateId === "string") updates.certificateId = req.body.certificateId;

    if (!Object.keys(updates).length) {
      return res.status(400).json({ message: "Nothing to update" });
    }

    const enrollment = await Enrollment.findOneAndUpdate(
      { learnerId: req.user._id, courseId },
      { $set: updates },
      { new: true, runValidators: true }
    ).populate({
      path: "courseId",
      populate: { path: "trainerId", select: "name" }
    });

    if (!enrollment) return res.status(404).json({ message: "Enrollment not found" });

    res.json(enrollment);
  } catch (err) {
    // handle duplicate certificateId error (unique constraint)
    if (err.code === 11000 && err.keyPattern && err.keyPattern.certificateId) {
      return res.status(400).json({ message: "certificateId already exists" });
    }
    console.error("Failed to update progress", err);
    res.status(500).json({ message: "Failed to update progress" });
  }
});

/* SUBMIT ASSESSMENT */
router.post("/assessment", protect, learnerOnly, async (req, res) => {
  try {
    const { courseId, score } = req.body;

    const assessment = await Assessment.create({
      learnerId: req.user._id,
      courseId,
      score,
      status: score >= 60 ? "Approved" : "Rejected"
    });

    // Persist assessment result on enrollment (update completed/progress if passed)
    const assessmentResult = { score, passed: score >= 60, date: new Date().toISOString() };
    const update = { assessmentResult };
    if (score >= 60) {
      update.completed = true;
      update.progress = 100;
    }

    await Enrollment.findOneAndUpdate(
      { learnerId: req.user._id, courseId },
      { $set: update }
    );

    res.json({
      message: "Assessment submitted",
      assessment
    });
  } catch (error) {
    console.error("Assessment submission failed", error);
    res.status(500).json({ message: "Assessment submission failed" });
  }
});

/* PUBLIC: VERIFY CERTIFICATE
   GET /api/learner/certificate/:certificateId
   Returns essential info about certificate if found */
router.get("/certificate/:certificateId", async (req, res) => {
  try {
    const { certificateId } = req.params;
    const enrollment = await Enrollment.findOne({ certificateId })
      .populate({ path: "courseId", populate: { path: "trainerId", select: "name" } })
      .populate({ path: "learnerId", select: "name email" });

    if (!enrollment) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.json({
      certificateId: enrollment.certificateId,
      learner: {
        id: enrollment.learnerId._id,
        name: enrollment.learnerId.name,
        email: enrollment.learnerId.email
      },
      course: {
        id: enrollment.courseId._id,
        title: enrollment.courseId.title,
        trainer: enrollment.courseId.trainerId?.name
      },
      assessmentResult: enrollment.assessmentResult || null,
      progress: enrollment.progress,
      completed: enrollment.completed,
      issuedAt: enrollment.updatedAt || enrollment.createdAt
    });
  } catch (err) {
    console.error("Certificate lookup failed", err);
    res.status(500).json({ message: "Certificate lookup failed" });
  }
});

export default router;