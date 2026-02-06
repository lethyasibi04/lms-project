import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, "SECRET_KEY");

      req.user = await User.findById(decoded.id).select("-password");
      next();
    } catch (error) {
      res.status(401).json({ message: "Not authorized" });
    }
  } else {
    res.status(401).json({ message: "No token provided" });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user.role === "admin") next();
  else res.status(403).json({ message: "Admin access only" });
};

export const trainerOnly = (req, res, next) => {
  if (req.user.role === "trainer") next();
  else res.status(403).json({ message: "Trainer access only" });
};

export const learnerOnly = (req, res, next) => {
  if (req.user.role === "learner") next();
  else res.status(403).json({ message: "Learner access only" });
};
