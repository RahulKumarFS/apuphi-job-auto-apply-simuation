import { Job } from "./Job.js";
import { JobApplication } from "./JobApplication.js";
import { Profile } from "./Profile.js";
import { User } from "./User.js";

User.hasOne(Profile, { foreignKey: "userId", as: "profile" });
Profile.belongsTo(User, { foreignKey: "userId", as: "user" });

User.hasMany(Job, { foreignKey: "employerId", as: "jobs" });
Job.belongsTo(User, { foreignKey: "employerId", as: "employer" });

User.hasMany(JobApplication, { foreignKey: "candidateId", as: "applications" });
JobApplication.belongsTo(User, { foreignKey: "candidateId", as: "candidate" });

Job.hasMany(JobApplication, { foreignKey: "jobId", as: "applications" });
JobApplication.belongsTo(Job, { foreignKey: "jobId", as: "job" });

export { User, Profile, Job, JobApplication };
