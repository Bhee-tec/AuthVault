import { AdminService } from "../../domain/services/admin.service.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { randomUUID } from "crypto";

export class ResetUserMfaUseCase {
  constructor(private service: AdminService) {}

  async execute(adminId: string, userId: string) {
    await this.service.resetMfa(userId);

    await this.service.log(
      AdminAction.create({
        id: randomUUID(),
        adminId,
        targetUserId: userId,
        action: "RESET_MFA",
      }),
    );
  }
}