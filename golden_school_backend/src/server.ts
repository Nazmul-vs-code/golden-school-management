import { createApp } from "./app.js";
import { loadEnvironment } from "./config/env.js";
import { sequelize } from "./db/sequelize.js";
import "./models/index.js";

async function startServer(): Promise<void> {
  const environment = loadEnvironment();
  await sequelize.authenticate();

  const app = createApp();
  const server = app.listen(environment.port, () => {
    console.log(`Golden backend listening on port ${environment.port}`);
  });

  const shutdown = () => {
    server.close(async () => {
      await sequelize.close();
      process.exit(0);
    });
  };

  process.on("SIGTERM", shutdown);
  process.on("SIGINT", shutdown);
}

void startServer().catch((error: unknown) => {
  console.error("Backend startup failed", error);
  process.exit(1);
});
