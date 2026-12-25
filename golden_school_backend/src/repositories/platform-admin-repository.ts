import { PlatformAdmin } from "../models/platform-admin.js";

export interface PlatformAdminRepository {
  isActive(userId: string): Promise<boolean>;
}

export class SequelizePlatformAdminRepository
  implements PlatformAdminRepository
{
  async isActive(userId: string): Promise<boolean> {
    const admin = await PlatformAdmin.findOne({
      where: {
        userId,
        status: "ACTIVE",
      },
      attributes: ["id"],
    });

    return Boolean(admin);
  }
}
