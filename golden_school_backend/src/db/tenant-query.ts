import type { TenantContext } from "../types/tenant-context.js";

export function tenantWhere<T extends object>(
  context: TenantContext,
  where: T,
): T & { school_id: string } {
  return {
    ...where,
    school_id: context.schoolId,
  };
}
