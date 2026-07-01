import { AdminService } from "../../domain/services/admin.service.js";
import { ActivateUserDto } from "../dto/admin.dto.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { randomUUID } from "crypto";

export class ActivateUserUseCase {
  constructor(private service: AdminService) {}

  async execute(adminId: string, dto: ActivateUserDto) {
    await this.service.activateUser(dto.userId);

    await this.service.log(
      AdminAction.create({
        id: randomUUID(),
        adminId,
        targetUserId: dto.userId,
        action: "ACTIVATE_USER",
      }),
    );
  }
}