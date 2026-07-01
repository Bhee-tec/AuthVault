import { AnalyticsRepository } from "../../domain/repositories/analytics.repository.js";
import { SecurityInsightsDto } from "../dto/security-insights.dto.js";

export class GetSecurityInsightsUseCase {
  constructor(
    private readonly analyticsRepository: AnalyticsRepository,
  ) {}

  async execute(): Promise<SecurityInsightsDto> {
    const failedLogins =
      await this.analyticsRepository.getFailedLogins(
        30,
      );

    return {
      failedLogins,
      passwordResets: 0,
      accountLocks: 0,
      suspiciousActivities: 0,
    };
  }
}