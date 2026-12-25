import type { RequestHandler } from "express";
import { AppError } from "../errors/app-error.js";
import type { PlatformAdminRepository } from "../repositories/platform-admin-repository.js";
import type { SchoolRole } from "../types/roles.js";
import { asyncHandler } from "../utils/async-handler.js";

export function authorizeSchoolRoles(
  ...allowedRoles: SchoolRole[]
): RequestHandler {
  return (request, response, next) => {
    const context = response.locals.tenantContext;

    if (!context || !allowedRoles.includes(context.role)) {
      throw new AppError(
        403,
        "FORBIDDEN",
        "You do not have permission to perform this action.",
      );
    }

    next();
  };
}

export function authorizePlatformAdmin(
  repository: PlatformAdminRepository,
): RequestHandler {
  return asyncHandler(async (request, response, next) => {
    const user = response.locals.authenticatedUser;

    if (!user || !(await repository.isActive(user.id))) {
      throw new AppError(
        403,
        "FORBIDDEN",
        "Platform administrator access is required.",
      );
    }

    next();
  });
}
