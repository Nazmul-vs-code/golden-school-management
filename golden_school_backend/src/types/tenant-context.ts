import type { MembershipStatus, SchoolRole } from "./roles.js";

export interface AuthenticatedUser {
  id: string;
  email: string;
}

export interface TenantContext {
  userId: string;
  schoolId: string;
  membershipId: string;
  role: SchoolRole;
  membershipStatus: MembershipStatus;
}
