import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";

export class Admission extends Model<
  InferAttributes<Admission>,
  InferCreationAttributes<Admission>
> {
  declare id: CreationOptional<string>;
  declare schoolId: string;
  declare studentId: string;
  declare academicSessionId: string;
  declare classId: string;
  declare sectionId: string | null;
  declare admissionNumber: string;
  declare status: CreationOptional<string>;
  declare appliedAt: CreationOptional<Date>;
  declare admittedAt: Date | null;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Admission.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    schoolId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "schools", key: "id" },
    },
    studentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "students", key: "id" },
    },
    academicSessionId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "academic_sessions", key: "id" },
    },
    classId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "classes", key: "id" },
    },
    sectionId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: "sections", key: "id" },
    },
    admissionNumber: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "PENDING",
    },
    appliedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    admittedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "admissions",
    underscored: true,
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["school_id", "student_id", "academic_session_id"],
        name: "admissions_school_student_session_unique",
      },
      {
        unique: true,
        fields: ["school_id", "admission_number"],
        name: "admissions_school_number_unique",
      },
    ],
  },
);
