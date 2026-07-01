import { AdminRepository } from "../../domain/repositories/admin.repository.js";

export class SystemOverviewUseCase {
  constructor(private repo: AdminRepository) {}

  execute() {
    return this.repo.getDashboard();
  }
}