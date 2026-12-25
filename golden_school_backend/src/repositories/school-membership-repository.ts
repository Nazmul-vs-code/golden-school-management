import { SchoolMembership } from "../models/school-membership.js";
import type {
  MembershipStatus,
  SchoolRole,
} from "../types/roles.js";

export interface ActiveSchoolMembership {
  id: string;
  schoolId: string;
  userId: string;
  role: SchoolRole;
  status: MembershipStatus;
}

export interface SchoolMembershipRepository {
  findActive(
    userId: string,
    schoolId: string,
  ): Promise<ActiveSchoolMembership | null>;
}

export class SequelizeSchoolMembershipRepository
  implements SchoolMembershipRepository
{
  async findActive(
    userId: string,
    schoolId: string,
  ): Promise<ActiveSchoolMembership | null> {
    const membership = await SchoolMembership.findOne({
      where: {
        userId,
        schoolId,
        status: "ACTIVE",
      },
      attributes: ["id", "schoolId", "userId", "role", "status"],
    });

    if (!membership) {
      return null;
    }

    return {
      id: membership.id,
      schoolId: membership.schoolId,
      userId: membership.userId,
      role: membership.role,
      status: membership.status,
    };
  }
}
