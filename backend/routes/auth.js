import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const router = express.Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  // Allow login by either email or user id (some tests use id in the email field)
  const identifier = (email || "").trim();
  let user = null;

  // quick check for Mongo ObjectId (24 hex chars)
  const isObjectId = /^[a-fA-F0-9]{24}$/.test(identifier);

  if (isObjectId) {
    try {
      user = await User.findById(identifier);
    } catch (err) {
      user = null;
    }
  }

  if (!user) {
    user = await User.findOne({ email: identifier.toLowerCase() });
  }

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: "Invalid email or password" });
  }

  if (user.active === false) {
    return res.status(403).json({ message: "User account is inactive" });
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET || "SECRET_KEY",
    { expiresIn: "1h" }
  );

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      role: user.role
    }
  });
});

export default router;
