import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

export class Job extends Model {}

Job.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    employerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "employer_id"
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    companyName: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "company_name"
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false
    },
    salary: {
      type: DataTypes.STRING,
      allowNull: true
    },
    skillsRequired: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "skills_required"
    },
    applicationDeadline: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "application_deadline"
    },
    isPublished: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: "is_published"
    }
  },
  {
    sequelize,
    modelName: "Job",
    tableName: "jobs",
    underscored: true
  }
);
