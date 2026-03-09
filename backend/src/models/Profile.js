import { DataTypes, Model } from "sequelize";
import { sequelize } from "../config/database.js";

export class Profile extends Model {}

Profile.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      field: "user_id"
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ""
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: ""
    },
    resumeLink: {
      type: DataTypes.STRING,
      allowNull: false,
      defaultValue: "",
      field: "resume_link"
    },
    skills: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ""
    },
    experience: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ""
    },
    education: {
      type: DataTypes.TEXT,
      allowNull: false,
      defaultValue: ""
    }
  },
  {
    sequelize,
    modelName: "Profile",
    tableName: "profiles",
    underscored: true
  }
);
