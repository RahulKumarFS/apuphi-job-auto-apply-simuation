import { Router } from "express";
import { Profile, User } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { comparePassword, hashPassword, signToken } from "../utils/auth.js";
import { sanitizeUser } from "../utils/serializers.js";

const router = Router();

router.post("/signup", asyncHandler(async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ message: "Email, password, and role are required." });
  }

  if (!["candidate", "employer"].includes(role)) {
    return res.status(400).json({ message: "Role must be candidate or employer." });
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    return res.status(409).json({ message: "Email already registered." });
  }

  const user = await User.create({
    email,
    password: await hashPassword(password),
    role
  });

  if (role === "candidate") {
    await Profile.create({
      userId: user.id,
      name: "",
      phone: "",
      resumeLink: "",
      skills: "",
      experience: "",
      education: ""
    });
  }

  const token = signToken(user);

  return res.status(201).json({
    token,
    user: sanitizeUser(user)
  });
}));

router.post("/login", asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid credentials." });
  }

  const token = signToken(user);

  return res.json({
    token,
    user: sanitizeUser(user)
  });
}));

export default router;
