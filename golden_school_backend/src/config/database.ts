import { loadEnvironment } from "./env.js";

interface DialectOptions {
  ssl?: {
    require: boolean;
    rejectUnauthorized: boolean;
    ca?: string;
  };
}

export interface DatabaseConfig {
  url: string;
  logging: boolean;
  dialectOptions?: DialectOptions;
}

export function createDatabaseConfig(): DatabaseConfig {
  const environment = loadEnvironment();
  const dialectOptions: DialectOptions = {};

  if (environment.databaseSsl) {
    dialectOptions.ssl = {
      require: true,
      rejectUnauthorized: environment.databaseSslRejectUnauthorized,
      ...(environment.databaseCaCert
        ? { ca: environment.databaseCaCert }
        : {}),
    };
  }

  return {
    url: environment.databaseUrl,
    logging: environment.nodeEnv === "development",
    ...(environment.databaseSsl ? { dialectOptions } : {}),
  };
}
