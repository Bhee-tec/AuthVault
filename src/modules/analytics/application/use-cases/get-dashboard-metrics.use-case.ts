import { AnalyticsRepository } from "../../domain/repositories/analytics.repository.js";
import { DashboardMetricsDto } from "../dto/dashboard-metrics.dto.js";

export class GetDashboardMetricsUseCase {
  constructor(
    private readonly analyticsRepository: AnalyticsRepository,
  ) {}

  async execute(): Promise<DashboardMetricsDto> {
    const metrics =
      await this.analyticsRepository.getDashboardMetrics();

    return {
      totalUsers: metrics.totalUsers,
      activeUsers: metrics.activeUsers,
      successfulLogins: metrics.successfulLogins,
      failedLogins: metrics.failedLogins,
      newUsers: metrics.newUsers,
    };
  }
}