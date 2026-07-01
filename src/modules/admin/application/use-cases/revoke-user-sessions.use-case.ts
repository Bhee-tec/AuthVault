import { AdminService } from "../../domain/services/admin.service.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { randomUUID } from "crypto";

export class RevokeUserSessionsUseCase {
  constructor(private service: AdminService) {}

  async execute(adminId: string, userId: string) {
    await this.service.revokeSessions(userId);

    await this.service.log(
      AdminAction.create({
        id: randomUUID(),
        adminId,
        targetUserId: userId,
        action: "REVOKE_SESSIONS",
      }),
    );
  }
}