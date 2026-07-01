import { AuditRepository } from "../../domain/repositories/audit.repository.js";

export class GetLogsUseCase {
  constructor(private readonly repo: AuditRepository) {}

  async execute(params: {
    userId?: string;
    limit?: number;
    offset?: number;
  }) {
    if (params.userId) {
      return this.repo.findByUser(
        params.userId,
        params.limit,
        params.offset
      );
    }

    return this.repo.findAll(params.limit, params.offset);
  }
}