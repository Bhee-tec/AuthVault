import { AnalyticsRepository } from "../../domain/repositories/analytics.repository.js";

export class GetFailedLoginsUseCase {
  constructor(
    private readonly analyticsRepository: AnalyticsRepository,
  ) {}

  async execute(days = 30): Promise<number> {
    return this.analyticsRepository.getFailedLogins(
      days,
    );
  }
}