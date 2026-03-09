import cors from "cors";
import express from "express";
import authRoutes from "./routes/auth.js";
import jobsRoutes from "./routes/jobs.js";
import profileRoutes from "./routes/profile.js";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/auth", authRoutes);
app.use("/jobs", jobsRoutes);
app.use("/profile", profileRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: "Internal server error." });
});
