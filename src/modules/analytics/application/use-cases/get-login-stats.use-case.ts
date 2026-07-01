import { AnalyticsRepository } from "../../domain/repositories/analytics.repository.js";
import { LoginStatsDto } from "../dto/login-stats.dto.js";

export class GetLoginStatsUseCase {
  constructor(
    private readonly analyticsRepository: AnalyticsRepository,
  ) {}

  async execute(
    startDate: Date,
    endDate: Date,
  ): Promise<LoginStatsDto> {
    const stats =
      await this.analyticsRepository.getLoginStats(
        startDate,
        endDate,
      );

    const successRate =
      stats.total > 0
        ? (stats.successful / stats.total) * 100
        : 0;

    const failureRate =
      stats.total > 0
        ? (stats.failed / stats.total) * 100
        : 0;

    return {
      ...stats,
      successRate,
      failureRate,
    };
  }
}