import { AdminService } from "../../domain/services/admin.service.js";
import { DeleteUserDto } from "../dto/admin.dto.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { randomUUID } from "crypto";

export class DeleteUserUseCase {
  constructor(private service: AdminService) {}

  async execute(adminId: string, dto: DeleteUserDto) {
    await this.service.deleteUser(dto.userId);

    await this.service.log(
      AdminAction.create({
        id: randomUUID(),
        adminId,
        targetUserId: dto.userId,
        action: "DELETE_USER",
      }),
    );
  }
}