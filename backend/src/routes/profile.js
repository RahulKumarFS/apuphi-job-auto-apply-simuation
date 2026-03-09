import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { requireRole } from "../middleware/requireRole.js";
import { Profile } from "../models/index.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.use(authenticate, requireRole("candidate"));

router.get("/", asyncHandler(async (req, res) => {
  const [profile] = await Profile.findOrCreate({
    where: { userId: req.user.id },
    defaults: {
      name: "",
      phone: "",
      resumeLink: "",
      skills: "",
      experience: "",
      education: ""
    }
  });
  return res.json(profile);
}));

router.put("/", asyncHandler(async (req, res) => {
  const [profile] = await Profile.findOrCreate({
    where: { userId: req.user.id },
    defaults: {
      name: "",
      phone: "",
      resumeLink: "",
      skills: "",
      experience: "",
      education: ""
    }
  });

  const updatedProfile = await profile.update({
    name: req.body.name ?? profile.name,
    phone: req.body.phone ?? profile.phone,
    resumeLink: req.body.resumeLink ?? profile.resumeLink,
    skills: req.body.skills ?? profile.skills,
    experience: req.body.experience ?? profile.experience,
    education: req.body.education ?? profile.education
  });

  return res.json(updatedProfile);
}));

export default router;
