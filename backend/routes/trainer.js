import express from "express";
import Course from "../models/Course.js";
import Assessment from "../models/Assessment.js";

const router = express.Router();

/* TRAINER COURSES */
router.get("/courses", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

/* ASSESSMENTS */
router.get("/assessments", async (req, res) => {
  const assessments = await Assessment.find();
  res.json(assessments);
});

/* APPROVE ASSESSMENT */
router.put("/assessment/:id/approve", async (req, res) => {
  await Assessment.findByIdAndUpdate(req.params.id, {
    status: "Approved"
  });
  res.json({ message: "Assessment approved" });
});

/* REJECT ASSESSMENT */
router.put("/assessment/:id/reject", async (req, res) => {
  await Assessment.findByIdAndUpdate(req.params.id, {
    status: "Rejected"
  });
  res.json({ message: "Assessment rejected" });
});

export default router;
