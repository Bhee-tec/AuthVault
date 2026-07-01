import { AuditLog } from "../entities/audit-log.entity.js";

export interface AuditRepository {
  create(log: AuditLog): Promise<void>;

  findByUser(userId: string, limit?: number, offset?: number): Promise<AuditLog[]>;

  findAll(limit?: number, offset?: number): Promise<AuditLog[]>;

  exportAll(): Promise<AuditLog[]>;
}