import { AssignRoleDto } from "../dto/rbac.dto.js";
import { RbacRepository } from "../../domain/repositories/rbac.repository.js";

export class AssignRoleUseCase {
  constructor(private readonly repo: RbacRepository) {}

  async execute(dto: AssignRoleDto) {
    return this.repo.assignRole(dto.userId, dto.roleId);
  }
}