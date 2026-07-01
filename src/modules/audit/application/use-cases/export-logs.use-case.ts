import { AuditRepository } from "../../domain/repositories/audit.repository.js";

export class ExportLogsUseCase {
  constructor(private readonly repo: AuditRepository) {}

  async execute() {
    const logs = await this.repo.exportAll();

    return logs.map((log) => ({
      id: log.id,
      userId: log.userId,
      action: log.action,
      resource: log.resource,
      metadata: JSON.stringify(log.metadata),
      ipAddress: log.ipAddress,
      userAgent: log.userAgent,
      createdAt: log.createdAt.toISOString(),
    }));
  }
}