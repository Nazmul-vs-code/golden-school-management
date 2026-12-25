import express from "express";
import { errorHandler } from "./middleware/error-handler.js";
import { healthRouter } from "./routes/health.js";

export function createApp() {
  const app = express();

  app.use(express.json({ limit: "1mb" }));
  app.use("/api/health", healthRouter);
  app.use(errorHandler);

  return app;
}
