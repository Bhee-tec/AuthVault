import { AdminService } from "../../domain/services/admin.service.js";
import { SuspendUserDto } from "../dto/admin.dto.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { randomUUID } from "crypto";

export class SuspendUserUseCase {
  constructor(private service: AdminService) {}

  async execute(adminId: string, dto: SuspendUserDto) {
    await this.service.suspendUser(dto.userId, dto.reason);

    await this.service.log(
      AdminAction.create({
        id: randomUUID(),
        adminId,
        targetUserId: dto.userId,
        action: "SUSPEND_USER",
        metadata: { reason: dto.reason },
      }),
    );
  }
}