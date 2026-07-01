import { AdminRepository } from "../../domain/repositories/admin.repository.js";

export class ViewAuditLogsUseCase {
  constructor(private repo: AdminRepository) {}

  execute(limit = 50, offset = 0) {
    return this.repo.getAuditLogs(limit, offset);
  }
}