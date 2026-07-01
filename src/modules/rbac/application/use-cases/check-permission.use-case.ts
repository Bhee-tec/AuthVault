import { RbacRepository } from "../../domain/repositories/rbac.repository.js";

export class CheckPermissionUseCase {
  constructor(private readonly repo: RbacRepository) {}

  async execute(userId: string, permission: string) {
    return this.repo.hasPermission(userId, permission);
  }
}