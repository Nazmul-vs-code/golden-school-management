import "dotenv/config";

export type EnvironmentName = "development" | "test" | "production";

export interface Environment {
  nodeEnv: EnvironmentName;
  port: number;
  databaseUrl: string;
  databaseSsl: boolean;
  databaseSslRejectUnauthorized: boolean;
  databaseCaCert?: string;
  betterAuthSecret: string;
  betterAuthUrl: string;
  trustedOrigins: string[];
}

function readRequired(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

function readBoolean(name: string, fallback: boolean): boolean {
  const value = process.env[name]?.trim().toLowerCase();

  if (!value) {
    return fallback;
  }

  if (value === "true") {
    return true;
  }

  if (value === "false") {
    return false;
  }

  throw new Error(`${name} must be either true or false`);
}

function readPort(): number {
  const value = process.env.PORT?.trim() ?? "4000";
  const port = Number(value);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }

  return port;
}

function readNodeEnvironment(): EnvironmentName {
  const value = process.env.NODE_ENV?.trim() ?? "development";

  if (value === "development" || value === "test" || value === "production") {
    return value;
  }

  throw new Error("NODE_ENV must be development, test, or production");
}

export function loadEnvironment(): Environment {
  const databaseCaCert = process.env.DATABASE_CA_CERT?.trim();

  return {
    nodeEnv: readNodeEnvironment(),
    port: readPort(),
    databaseUrl: readRequired("DATABASE_URL"),
    databaseSsl: readBoolean("DATABASE_SSL", true),
    databaseSslRejectUnauthorized: readBoolean(
      "DATABASE_SSL_REJECT_UNAUTHORIZED",
      true,
    ),
    ...(databaseCaCert ? { databaseCaCert } : {}),
    betterAuthSecret: readRequired("BETTER_AUTH_SECRET"),
    betterAuthUrl: readRequired("BETTER_AUTH_URL"),
    trustedOrigins: (process.env.TRUSTED_ORIGINS ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  };
}
