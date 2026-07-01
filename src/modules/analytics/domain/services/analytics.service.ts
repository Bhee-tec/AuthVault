import { AnalyticsRepository } from "../repositories/analytics.repository.js";

export class AnalyticsService {
  constructor(
    private readonly analyticsRepository: AnalyticsRepository,
  ) {}

  async getDashboardMetrics() {
    return this.analyticsRepository.getDashboardMetrics();
  }

  async getLoginStats(
    startDate: Date,
    endDate: Date,
  ) {
    return this.analyticsRepository.getLoginStats(
      startDate,
      endDate,
    );
  }

  async getFailedLogins(days: number) {
    return this.analyticsRepository.getFailedLogins(
      days,
    );
  }

  async getActiveUsers(days: number) {
    return this.analyticsRepository.getActiveUsers(
      days,
    );
  }

  async getUserGrowth(
    startDate: Date,
    endDate: Date,
  ) {
    return this.analyticsRepository.getUserGrowth(
      startDate,
      endDate,
    );
  }
}