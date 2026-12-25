import type {
  ErrorRequestHandler,
  NextFunction,
  Request,
  Response,
} from "express";
import {
  ForeignKeyConstraintError,
  UniqueConstraintError,
} from "sequelize";
import { AppError } from "../errors/app-error.js";

interface ErrorResponse {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
}

export function errorHandler(
  error: unknown,
  request: Request,
  response: Response,
  next: NextFunction,
): void {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof AppError) {
    const body: ErrorResponse = {
      error: {
        code: error.code,
        message: error.message,
        ...(error.details ? { details: error.details } : {}),
      },
    };
    response.status(error.statusCode).json(body);
    return;
  }

  if (error instanceof UniqueConstraintError) {
    response.status(409).json({
      error: {
        code: "CONFLICT",
        message: "A record with these values already exists.",
      },
    });
    return;
  }

  if (error instanceof ForeignKeyConstraintError) {
    response.status(409).json({
      error: {
        code: "INVALID_REFERENCE",
        message: "A referenced record is invalid.",
      },
    });
    return;
  }

  console.error("Unhandled backend error", error);
  response.status(500).json({
    error: {
      code: "INTERNAL_ERROR",
      message: "An unexpected error occurred.",
    },
  });
}
