import type { AuthenticatedUser } from "../types/tenant-context.js";
import type { SessionProvider } from "./session-provider.js";

export interface BetterAuthSessionApi {
  api: {
    getSession(options: {
      headers: Headers;
    }): Promise<{ user: { id: string; email: string } } | null>;
  };
}

export function createBetterAuthSessionProvider(
  auth: BetterAuthSessionApi,
): SessionProvider {
  return {
    async getSession(headers: Headers): Promise<AuthenticatedUser | null> {
      const session = await auth.api.getSession({ headers });

      if (!session) {
        return null;
      }

      return {
        id: session.user.id,
        email: session.user.email,
      };
    },
  };
}
