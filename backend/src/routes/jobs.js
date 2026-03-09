import { Router } from "express";
import { authenticate } from "../middleware/authenticate.js";
import { authenticateOptional } from "../middleware/authenticateOptional.js";
import { requireRole } from "../middleware/requireRole.js";
import { Job, JobApplication, Profile, User } from "../models/index.js";
import { buildAutoApplication } from "../utils/application.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

async function findPublishedJob(jobId) {
  return Job.findOne({
    where: { id: jobId, isPublished: true }
  });
}

async function ensureCandidateHasNotApplied(jobId, candidateId) {
  const existing = await JobApplication.findOne({
    where: { jobId, candidateId }
  });

  return existing;
}

async function appendAppliedState(job, candidateId) {
  if (!candidateId) {
    return {
      ...job.toJSON(),
      hasApplied: false
    };
  }

  const existing = await ensureCandidateHasNotApplied(job.id, candidateId);

  return {
    ...job.toJSON(),
    hasApplied: Boolean(existing)
  };
}

router.get("/", authenticateOptional, asyncHandler(async (req, res) => {
  const jobs = await Job.findAll({
    where: { isPublished: true },
    include: [{ model: User, as: "employer", attributes: ["id", "email"] }],
    order: [["createdAt", "DESC"]]
  });

  if (req.user?.role !== "candidate") {
    return res.json(jobs.map((job) => ({ ...job.toJSON(), hasApplied: false })));
  }

  const enrichedJobs = await Promise.all(
    jobs.map((job) => appendAppliedState(job, req.user.id))
  );

  return res.json(enrichedJobs);
}));

router.get("/employer", authenticate, requireRole("employer"), asyncHandler(async (req, res) => {
  const jobs = await Job.findAll({
    where: { employerId: req.user.id },
    include: [
      {
        model: JobApplication,
        as: "applications"
      }
    ],
    order: [["createdAt", "DESC"]]
  });

  return res.json(jobs);
}));

router.get("/:id", authenticateOptional, asyncHandler(async (req, res) => {
  const job = await Job.findByPk(req.params.id, {
    include: [{ model: User, as: "employer", attributes: ["id", "email"] }]
  });

  if (!job || !job.isPublished) {
    return res.status(404).json({ message: "Job not found." });
  }

  return res.json(await appendAppliedState(job, req.user?.role === "candidate" ? req.user.id : null));
}));

router.post("/", authenticate, requireRole("employer"), asyncHandler(async (req, res) => {
  const {
    title,
    companyName,
    description,
    location,
    salary,
    skillsRequired,
    applicationDeadline,
    isPublished
  } = req.body;

  if (!title || !companyName || !description || !location || !skillsRequired || !applicationDeadline) {
    return res.status(400).json({ message: "Missing required job fields." });
  }

  const job = await Job.create({
    employerId: req.user.id,
    title,
    companyName,
    description,
    location,
    salary: salary || null,
    skillsRequired,
    applicationDeadline,
    isPublished: Boolean(isPublished)
  });

  return res.status(201).json(job);
}));

router.patch("/:id/publish", authenticate, requireRole("employer"), asyncHandler(async (req, res) => {
  const job = await Job.findOne({
    where: { id: req.params.id, employerId: req.user.id }
  });

  if (!job) {
    return res.status(404).json({ message: "Job not found." });
  }

  await job.update({ isPublished: true });
  return res.json(job);
}));

router.get("/employer/list", authenticate, requireRole("employer"), asyncHandler(async (req, res) => {
  const jobs = await Job.findAll({
    where: { employerId: req.user.id },
    include: [
      {
        model: JobApplication,
        as: "applications"
      }
    ],
    order: [["createdAt", "DESC"]]
  });

  return res.json(jobs);
}));

router.get("/:id/applications", authenticate, requireRole("employer"), asyncHandler(async (req, res) => {
  const job = await Job.findOne({
    where: { id: req.params.id, employerId: req.user.id }
  });

  if (!job) {
    return res.status(404).json({ message: "Job not found." });
  }

  const applications = await JobApplication.findAll({
    where: { jobId: job.id },
    include: [
      { model: User, as: "candidate", attributes: ["id", "email"] },
      { model: Job, as: "job", attributes: ["id", "title", "companyName"] }
    ],
    order: [["appliedAt", "DESC"]]
  });

  return res.json(applications);
}));

router.post("/:id/apply", authenticate, requireRole("candidate"), asyncHandler(async (req, res) => {
  const job = await findPublishedJob(req.params.id);
  if (!job) {
    return res.status(404).json({ message: "Published job not found." });
  }

  const existing = await ensureCandidateHasNotApplied(job.id, req.user.id);
  if (existing) {
    return res.status(409).json({ message: "You have already applied to this job." });
  }

  const { fullName, email, phoneNumber, resumeLink, coverLetter } = req.body;

  if (!fullName || !email || !phoneNumber || !resumeLink || !coverLetter) {
    return res.status(400).json({ message: "All application fields are required." });
  }

  const application = await JobApplication.create({
    jobId: job.id,
    candidateId: req.user.id,
    applicationData: {
      fullName,
      email,
      phoneNumber,
      resumeLink,
      coverLetter
    },
    source: "manual"
  });

  return res.status(201).json(application);
}));

router.post("/:id/auto-apply", authenticate, requireRole("candidate"), asyncHandler(async (req, res) => {
  const job = await findPublishedJob(req.params.id);
  if (!job) {
    return res.status(404).json({ message: "Published job not found." });
  }

  const existing = await ensureCandidateHasNotApplied(job.id, req.user.id);
  if (existing) {
    return res.status(409).json({ message: "You have already applied to this job." });
  }

  const profile = await Profile.findOne({ where: { userId: req.user.id } });

  if (!profile || !profile.name || !profile.phone || !profile.resumeLink) {
    return res.status(400).json({ message: "Complete your candidate profile before using auto apply." });
  }

  const application = await JobApplication.create({
    jobId: job.id,
    candidateId: req.user.id,
    applicationData: buildAutoApplication(profile, req.user),
    source: "auto"
  });

  return res.status(201).json(application);
}));

export default router;
