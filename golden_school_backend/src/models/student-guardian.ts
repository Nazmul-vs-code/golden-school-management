import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";

export class StudentGuardian extends Model<
  InferAttributes<StudentGuardian>,
  InferCreationAttributes<StudentGuardian>
> {
  declare id: CreationOptional<string>;
  declare schoolId: string;
  declare studentId: string;
  declare guardianId: string;
  declare relationship: string;
  declare isPrimary: CreationOptional<boolean>;
  declare canPickup: CreationOptional<boolean>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

StudentGuardian.init(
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
    guardianId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "guardians", key: "id" },
    },
    relationship: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    isPrimary: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    canPickup: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "student_guardians",
    underscored: true,
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["school_id", "student_id", "guardian_id"],
        name: "student_guardians_school_student_guardian_unique",
      },
    ],
  },
);
