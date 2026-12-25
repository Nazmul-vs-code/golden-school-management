import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";
import type { TenantContextService } from "../services/tenant-context-service.js";
import { asyncHandler } from "../utils/async-handler.js";
import { requireUuid } from "../validation/tenant.js";

function readSchoolId(request: Parameters<RequestHandler>[0]): string {
  const parameter = request.params.schoolId;
  const header = request.headers["x-active-school-id"];

  if (typeof parameter === "string") {
    return requireUuid(parameter);
  }

  if (typeof header === "string") {
    return requireUuid(header);
  }

  throw new AppError(
    400,
    "MISSING_SCHOOL_ID",
    "An active school id is required.",
  );
}

export function createTenantContextMiddleware(
  tenantContextService: TenantContextService,
): RequestHandler {
  return asyncHandler(async (request, response, next) => {
    const user = response.locals.authenticatedUser;

    if (!user) {
      throw new AppError(
        401,
        "UNAUTHENTICATED",
        "Authentication is required.",
      );
    }

    const schoolId = readSchoolId(request);
    response.locals.tenantContext =
      await tenantContextService.resolve(user.id, schoolId);
    next();
  });
}
