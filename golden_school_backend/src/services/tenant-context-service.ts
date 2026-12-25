import { AppError } from "../errors/app-error.js";
import type {
  ActiveSchoolMembership,
  SchoolMembershipRepository,
} from "../repositories/school-membership-repository.js";
import type { TenantContext } from "../types/tenant-context.js";

export class TenantContextService {
  constructor(
    private readonly membershipRepository: SchoolMembershipRepository,
  ) {}

  async resolve(
    userId: string,
    schoolId: string,
  ): Promise<TenantContext> {
    const membership =
      await this.membershipRepository.findActive(userId, schoolId);

    if (!membership) {
      throw new AppError(
        403,
        "TENANT_ACCESS_DENIED",
        "You do not have access to this school.",
      );
    }

    return this.toTenantContext(membership);
  }

  private toTenantContext(
    membership: ActiveSchoolMembership,
  ): TenantContext {
    return {
      userId: membership.userId,
      schoolId: membership.schoolId,
      membershipId: membership.id,
      role: membership.role,
      membershipStatus: membership.status,
    };
  }
}
