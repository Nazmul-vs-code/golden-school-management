export const SCHOOL_ROLES = [
  "SCHOOL_ADMIN",
  "PRINCIPAL",
  "TEACHER",
  "STAFF",
  "STUDENT",
  "GUARDIAN",
] as const;

export type SchoolRole = (typeof SCHOOL_ROLES)[number];

export const ACTIVE_MEMBERSHIP_STATUS = "ACTIVE";

export type MembershipStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";
