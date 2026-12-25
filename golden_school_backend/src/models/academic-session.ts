import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";

export class AcademicSession extends Model<
  InferAttributes<AcademicSession>,
  InferCreationAttributes<AcademicSession>
> {
  declare id: CreationOptional<string>;
  declare schoolId: string;
  declare name: string;
  declare startDate: Date;
  declare endDate: Date;
  declare isCurrent: CreationOptional<boolean>;
  declare status: CreationOptional<string>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

AcademicSession.init(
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
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    isCurrent: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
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
    tableName: "academic_sessions",
    underscored: true,
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["school_id", "name"],
        name: "academic_sessions_school_name_unique",
      },
      {
        unique: true,
        fields: ["school_id", "id"],
        name: "academic_sessions_school_id_unique",
      },
      {
        unique: true,
        fields: ["school_id", "is_current"],
        where: { is_current: true },
        name: "academic_sessions_one_current",
      },
    ],
  },
);
