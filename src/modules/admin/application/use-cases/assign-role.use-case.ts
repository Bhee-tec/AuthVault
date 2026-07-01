import { AdminService } from "../../domain/services/admin.service.js";
import { RoleDto } from "../dto/admin.dto.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { randomUUID } from "crypto";

export class AssignRoleUseCase {
  constructor(private service: AdminService) {}

  async execute(adminId: string, dto: RoleDto) {
    await this.service.assignRole(dto.userId, dto.role);

    await this.service.log(
      AdminAction.create({
        id: randomUUID(),
        adminId,
        targetUserId: dto.userId,
        action: "ASSIGN_ROLE",
        metadata: { role: dto.role },
      }),
    );
  }
}