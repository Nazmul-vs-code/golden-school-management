import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";
import { SCHOOL_ROLES } from "../types/roles.js";

export class SchoolMembership extends Model<
  InferAttributes<SchoolMembership>,
  InferCreationAttributes<SchoolMembership>
> {
  declare id: CreationOptional<string>;
  declare schoolId: string;
  declare userId: string;
  declare role: (typeof SCHOOL_ROLES)[number];
  declare status: CreationOptional<"ACTIVE" | "INACTIVE" | "SUSPENDED">;
  declare joinedAt: CreationOptional<Date>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

SchoolMembership.init(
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
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "users", key: "id" },
    },
    role: {
      type: DataTypes.ENUM(...SCHOOL_ROLES),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE", "SUSPENDED"),
      allowNull: false,
      defaultValue: "ACTIVE",
    },
    joinedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "school_memberships",
    underscored: true,
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["user_id", "school_id"],
        name: "school_memberships_user_school_unique",
      },
      {
        unique: true,
        fields: ["school_id", "id"],
        name: "school_memberships_school_id_unique",
      },
    ],
  },
);
