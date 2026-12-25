import type { AuthenticatedUser } from "../types/tenant-context.js";

export interface SessionProvider {
  getSession(headers: Headers): Promise<AuthenticatedUser | null>;
}
