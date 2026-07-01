import { AdminService } from "../../domain/services/admin.service.js";
import { RoleDto } from "../dto/admin.dto.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { randomUUID } from "crypto";

export class RevokeRoleUseCase {
  constructor(private service: AdminService) {}

  async execute(adminId: string, dto: RoleDto) {
    await this.service.revokeRole(dto.userId, dto.role);

    await this.service.log(
      AdminAction.create({
        id: randomUUID(),
        adminId,
        targetUserId: dto.userId,
        action: "REVOKE_ROLE",
        metadata: { role: dto.role },
      }),
    );
  }
}