import { Dashboard } from "../../domain/entities/dashboard.entity.js";

export class DashboardMapper {
  static toDomain(data: {
    totalUsers: number;
    activeUsers: number;
    suspendedUsers: number;
    totalAdmins: number;
    totalActions: number;
  }): Dashboard {
    return Dashboard.create(data);
  }
}