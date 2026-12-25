import type { RequestHandler } from "express";
import type { SessionProvider } from "../auth/session-provider.js";
import { AppError } from "../errors/app-error.js";
import { asyncHandler } from "../utils/async-handler.js";

export function createAuthenticateMiddleware(
  sessionProvider: SessionProvider,
): RequestHandler {
  return asyncHandler(async (request, response, next) => {
    const headers = new Headers();

    for (const [name, value] of Object.entries(request.headers)) {
      if (typeof value === "string") {
        headers.set(name, value);
      } else if (Array.isArray(value)) {
        headers.set(name, value.join(", "));
      }
    }

    const user = await sessionProvider.getSession(headers);

    if (!user) {
      throw new AppError(
        401,
        "UNAUTHENTICATED",
        "Authentication is required.",
      );
    }

    response.locals.authenticatedUser = user;
    next();
  });
}
