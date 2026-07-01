import { AdminRepository } from "../repositories/admin.repository.js";
import { AdminAction } from "../entities/admin-action.entity.js";

export class AdminService {
  constructor(private readonly repo: AdminRepository) {}

  async log(action: AdminAction) {
    return this.repo.createAction(action);
  }

  async suspendUser(userId: string, reason?: string) {
    await this.repo.suspendUser(userId, reason);
  }

  async activateUser(userId: string) {
    await this.repo.activateUser(userId);
  }

  async deleteUser(userId: string) {
    await this.repo.deleteUser(userId);
  }

  async resetMfa(userId: string) {
    await this.repo.resetUserMfa(userId);
  }

  async revokeSessions(userId: string) {
    await this.repo.revokeUserSessions(userId);
  }

  async assignRole(userId: string, role: string) {
    await this.repo.assignRole(userId, role);
  }

  async revokeRole(userId: string, role: string) {
    await this.repo.revokeRole(userId, role);
  }

  async dashboard() {
    return this.repo.getDashboard();
  }
}