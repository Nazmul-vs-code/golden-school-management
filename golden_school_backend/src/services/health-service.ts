export interface HealthStatus {
  status: "ok";
  service: "golden-school-backend";
}

export class HealthService {
  getStatus(): HealthStatus {
    return {
      status: "ok",
      service: "golden-school-backend",
    };
  }
}
