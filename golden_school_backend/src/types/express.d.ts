import type {
  AuthenticatedUser,
  TenantContext,
} from "./tenant-context.js";

declare global {
  namespace Express {
    interface Locals {
      authenticatedUser?: AuthenticatedUser;
      tenantContext?: TenantContext;
    }
  }
}

export {};
