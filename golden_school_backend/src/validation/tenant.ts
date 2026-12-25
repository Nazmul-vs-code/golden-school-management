import { AppError } from "../errors/app-error.js";
import { isUuid } from "../utils/uuid.js";

export function requireUuid(value: string | undefined): string {
  if (!value || !isUuid(value)) {
    throw new AppError(
      400,
      "INVALID_SCHOOL_ID",
      "A valid school id is required.",
    );
  }

  return value;
}
