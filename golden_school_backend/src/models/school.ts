import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";

export class School extends Model<
  InferAttributes<School>,
  InferCreationAttributes<School>
> {
  declare id: CreationOptional<string>;
  declare name: string;
  declare slug: string;
  declare code: string;
  declare status: CreationOptional<string>;
  declare subscriptionStatus: CreationOptional<string>;
  declare subscriptionEndsAt: Date | null;
  declare timezone: CreationOptional<string>;
  declare locale: CreationOptional<string>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

School.init(
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    status: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "ACTIVE",
    },
    subscriptionStatus: {
      type: DataTypes.STRING(30),
      allowNull: false,
      defaultValue: "TRIAL",
    },
    subscriptionEndsAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    timezone: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: "UTC",
    },
    locale: {
      type: DataTypes.STRING(20),
      allowNull: false,
      defaultValue: "en",
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE,
  },
  {
    sequelize,
    tableName: "schools",
    underscored: true,
    timestamps: true,
  },
);
