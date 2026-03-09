import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

export class JobApplication extends Model {}

JobApplication.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    jobId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "job_id"
    },
    candidateId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "candidate_id"
    },
    applicationData: {
      type: DataTypes.JSONB,
      allowNull: false,
      field: "application_data"
    },
    appliedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "applied_at"
    },
    source: {
      type: DataTypes.ENUM("manual", "auto"),
      allowNull: false,
      defaultValue: "manual"
    }
  },
  {
    sequelize,
    modelName: "JobApplication",
    tableName: "job_applications",
    underscored: true
  }
);
