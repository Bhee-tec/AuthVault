import { AuditAction } from "../../domain/entities/audit-log.entity.js";

export interface CreateAuditDto {
  userId: string;
  action: AuditAction;
  resource: string;
  metadata?: Record<string, any>;
  ipAddress: string;
  userAgent: string;
}

export interface GetAuditLogsDto {
  userId?: string;
  limit?: number;
  offset?: number;
}