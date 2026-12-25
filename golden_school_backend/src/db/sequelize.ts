import { Sequelize } from "sequelize";
import { createDatabaseConfig } from "../config/database.js";

const config = createDatabaseConfig();

export const sequelize = new Sequelize(config.url, {
  dialect: "postgres",
  logging: config.logging ? console.log : false,
  ...(config.dialectOptions
    ? { dialectOptions: config.dialectOptions }
    : {}),
});
