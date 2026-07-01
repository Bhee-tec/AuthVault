import { AdminAction } from "../entities/admin-action.entity.js";
import { Dashboard } from "../entities/dashboard.entity.js";

export interface AdminRepository {
  suspendUser(userId: string, reason?: string): Promise<void>;
  activateUser(userId: string): Promise<void>;
  deleteUser(userId: string): Promise<void>;

  resetUserMfa(userId: string): Promise<void>;
  revokeUserSessions(userId: string): Promise<void>;

  assignRole(userId: string, role: string): Promise<void>;
  revokeRole(userId: string, role: string): Promise<void>;

  createAction(action: AdminAction): Promise<void>;
  getAuditLogs(limit: number, offset: number): Promise<AdminAction[]>;

  getDashboard(): Promise<Dashboard>;
}