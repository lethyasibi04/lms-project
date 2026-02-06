import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import adminRoutes from "./routes/admin.js";
import trainerRoutes from "./routes/trainer.js";
import learnerRoutes from "./routes/learner.js";
import authRoutes from "./routes/auth.js";

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());

/* ================= DATABASE ================= */
mongoose
  .connect("mongodb://127.0.0.1:27017/lms")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB Error:", err));

/* ================= ROUTES ================= */
app.get("/", (req, res) => {
  res.send("LMS Backend Running Successfully");
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/trainer", trainerRoutes);
app.use("/api/learner", learnerRoutes);

/* ================= SERVER ================= */
const PORT = 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle port already in use error
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`Port ${PORT} is already in use. Trying port ${PORT + 1}...`);
    const altServer = app.listen(PORT + 1, () => {
      console.log(`Server running on port ${PORT + 1}`);
    });
  } else {
    throw err;
  }
});
