import { CreateRoleDto } from "../dto/rbac.dto.js";
import { RbacRepository } from "../../domain/repositories/rbac.repository.js";
import { RoleEntity } from "../../domain/entities/role.entity.js";

export class CreateRoleUseCase {
  constructor(private readonly repo: RbacRepository) {}

  async execute(dto: CreateRoleDto) {
    const exists = await this.repo.findRoleByName(dto.name);

    if (exists) {
      throw new Error("Role already exists");
    }

    const role = new RoleEntity(
      crypto.randomUUID(),
      dto.name,
      dto.description ?? null
    );

    return this.repo.createRole(role, dto.permissions);
  }
}