import { AuditLog } from "../../domain/entities/audit-log.entity.js";

export class AuditMapper {
  static toResponse(log: AuditLog) {
    return {
      id: log.id,
      userId: log.userId,
      action: log.action,
      resource: log.resource,
      metadata: log.metadata,
      ipAddress: log.ipAddress,
      userAgent: log.userAgent,
      createdAt: log.createdAt,
    };
  }
}