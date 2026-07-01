import { RbacRepository } from "../repositories/rbac.repository.js";

export class RbacService {
  constructor(private readonly repo: RbacRepository) {}

  async userHasPermission(userId: string, permission: string) {
    return this.repo.hasPermission(userId, permission);
  }

  async assign(userId: string, roleId: string) {
    return this.repo.assignRole(userId, roleId);
  }
}