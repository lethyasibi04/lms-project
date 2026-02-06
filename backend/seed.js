import mongoose from "mongoose";
import bcrypt from "bcryptjs";

import User from "./models/User.js";
import Course from "./models/Course.js";
import Enrollment from "./models/Enrollment.js";
import Assessment from "./models/Assessment.js";

await mongoose.connect("mongodb://127.0.0.1:27017/lms");

const hash = (pwd) => bcrypt.hashSync(pwd, 10);

const uid = () => new mongoose.Types.ObjectId().toString();

const seedDatabase = async () => {
  await User.deleteMany();
  await Course.deleteMany();
  await Enrollment.deleteMany();
  await Assessment.deleteMany();

  /* ===== USERS ===== */
  const admin = await User.create({
    name: "Admin User",
    email: "admin@lms.com",
    password: hash("admin123"),
    role: "admin"
  });

  const trainer1 = await User.create({
    name: "Trainer Alice",
    email: "alice@lms.com",
    password: hash("trainer123"),
    role: "trainer"
  });

  const learner1 = await User.create({
    name: "Learner One",
    email: "learner1@lms.com",
    password: hash("learner123"),
    role: "learner"
  });

  const john = await User.create({
    name: "John",
    email: "John@lms.com",
    password: hash("john123"),
    role: "learner"
  });

  /* ===== COURSES ===== */
  const fsd = await Course.create({
    title: "Full Stack Web Development",
    trainerId: trainer1._id,
    published: true
  });

  const node = await Course.create({
    title: "Node.js Basics",
    trainerId: trainer1._id,
    published: true
  });

  /* ===== ENROLLMENTS ===== */
  await Enrollment.create({
    learnerId: learner1._id,
    courseId: fsd._id,
    progress: 75
  });

  // Add more enrollments so learners see multiple courses in their dashboard
  await Enrollment.create({
    learnerId: learner1._id,
    courseId: node._id,
    progress: 30,
    certificateId: uid()
  });

  await Enrollment.create({
    learnerId: john._id,
    courseId: fsd._id,
    progress: 45,
    certificateId: uid()
  });

  await Enrollment.create({
    learnerId: john._id,
    courseId: node._id,
    progress: 10,
    certificateId: uid()
  });

  /* ===== ASSESSMENTS ===== */
  await Assessment.create({
    learnerId: learner1._id,
    courseId: node._id,
    score: 78,
    status: "Approved"
  });

  console.log("✅ Database seeded with login-ready users");
  process.exit();
};

seedDatabase();
