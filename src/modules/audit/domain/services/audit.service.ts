import { AuditRepository } from "../repositories/audit.repository.js";
import { AuditLog, AuditAction } from "../entities/audit-log.entity.js";

export class AuditService {
  constructor(private readonly repo: AuditRepository) {}

  async log(params: {
    userId: string;
    action: AuditAction;
    resource: string;
    metadata?: Record<string, any>;
    ipAddress: string;
    userAgent: string;
  }) {
    const log = AuditLog.create({
      ...params,
      metadata: params.metadata ?? {}, // ✅ FIX HERE
    });

    await this.repo.create(log);
    return log;
  }
}