import { AnalyticsRepository } from "../../domain/repositories/analytics.repository.js";
import { UserGrowthDto } from "../dto/user-growth.dto.js";

export class GetUserGrowthUseCase {
  constructor(
    private readonly analyticsRepository: AnalyticsRepository,
  ) {}

  async execute(
    startDate: Date,
    endDate: Date,
  ): Promise<UserGrowthDto[]> {
    return this.analyticsRepository.getUserGrowth(
      startDate,
      endDate,
    );
  }
}