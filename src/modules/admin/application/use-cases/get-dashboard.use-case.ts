import { AdminService } from "../../domain/services/admin.service.js";

export class GetDashboardUseCase {
  constructor(private service: AdminService) {}

  execute() {
    return this.service.dashboard();
  }
}