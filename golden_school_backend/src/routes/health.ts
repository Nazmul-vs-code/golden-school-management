import { Router } from "express";
import { createHealthController } from "../controllers/health-controller.js";
import { HealthService } from "../services/health-service.js";

const router = Router();
const healthService = new HealthService();

router.get("/", createHealthController(healthService));

export { router as healthRouter };
