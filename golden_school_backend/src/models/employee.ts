import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";

export class Employee extends Model<
  InferAttributes<Employee>,
  InferCreationAttributes<Employee>
> {
  declare id: CreationOptional<string>;
  declare schoolId: string;
  declare membershipId: string | null;
  declare employeeCode: string;
  declare jobTitle: string;
  declare department: string | null;
  declare hireDate: Date | null;
  declare status: CreationOptional<string>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Employee.init(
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
    membershipId: {
      type: DataTypes.UUID,
      allowNull: true,
      unique: true,
      references: { model: "school_memberships", key: "id" },
    },
    employeeCode: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    jobTitle: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    department: {
      type: DataTypes.STRING(150),
      allowNull: true,
    },
    hireDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "ACTIVE",
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "employees",
    underscored: true,
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["school_id", "employee_code"],
        name: "employees_school_code_unique",
      },
      {
        unique: true,
        fields: ["school_id", "id"],
        name: "employees_school_id_unique",
      },
    ],
  },
);
