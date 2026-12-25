import {
  DataTypes,
  Model,
  type CreationOptional,
  type InferAttributes,
  type InferCreationAttributes,
} from "sequelize";
import { sequelize } from "../db/sequelize.js";

export class Section extends Model<
  InferAttributes<Section>,
  InferCreationAttributes<Section>
> {
  declare id: CreationOptional<string>;
  declare schoolId: string;
  declare classId: string;
  declare name: string;
  declare code: string;
  declare capacity: number | null;
  declare status: CreationOptional<string>;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;
}

Section.init(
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
    classId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: "classes", key: "id" },
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 0 },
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
    tableName: "sections",
    underscored: true,
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["school_id", "class_id", "code"],
        name: "sections_school_class_code_unique",
      },
      {
        unique: true,
        fields: ["school_id", "id"],
        name: "sections_school_id_unique",
      },
    ],
  },
);
