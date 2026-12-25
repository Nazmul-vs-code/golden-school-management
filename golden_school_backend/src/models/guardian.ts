import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";

export class Guardian extends Model<
  InferAttributes<Guardian>,
  InferCreationAttributes<Guardian>
> {
  declare id: CreationOptional<string>;
  declare schoolId: string;
  declare membershipId: string | null;
  declare firstName: string;
  declare lastName: string;
  declare phone: string | null;
  declare email: string | null;
  declare status: CreationOptional<string>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Guardian.init(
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
    firstName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    lastName: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING(40),
      allowNull: true,
    },
    email: {
      type: DataTypes.STRING(320),
      allowNull: true,
      validate: { isEmail: true },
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
    tableName: "guardians",
    underscored: true,
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["school_id", "id"],
        name: "guardians_school_id_unique",
      },
    ],
  },
);
