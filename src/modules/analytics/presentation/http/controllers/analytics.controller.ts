import { Request, Response, NextFunction } from "express";

import { GetLoginStatsUseCase } from "../../../application/use-cases/get-login-stats.use-case.js";
import { GetActiveUsersUseCase } from "../../../application/use-cases/get-active-users.use-case.js";
import { GetFailedLoginsUseCase } from "../../../application/use-cases/get-failed-logins.use-case.js";
import { GetSecurityInsightsUseCase } from "../../../application/use-cases/get-security-insights.use-case.js";
import { GetUserGrowthUseCase } from "../../../application/use-cases/get-user-growth.use-case.js";
import { GetDashboardMetricsUseCase } from "../../../application/use-cases/get-dashboard-metrics.use-case.js";

export class AnalyticsController {
  constructor(
    private readonly getLoginStatsUseCase: GetLoginStatsUseCase,
    private readonly getActiveUsersUseCase: GetActiveUsersUseCase,
    private readonly getFailedLoginsUseCase: GetFailedLoginsUseCase,
    private readonly getSecurityInsightsUseCase: GetSecurityInsightsUseCase,
    private readonly getUserGrowthUseCase: GetUserGrowthUseCase,
    private readonly getDashboardMetricsUseCase: GetDashboardMetricsUseCase,
  ) {}

  getLoginStats = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const startDate = new Date(
        req.query.startDate as string,
      );

      const endDate = new Date(
        req.query.endDate as string,
      );

      const data =
        await this.getLoginStatsUseCase.execute(
          startDate,
          endDate,
        );

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  getActiveUsers = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const days = Number(req.query.days ?? 30);

      const data =
        await this.getActiveUsersUseCase.execute(
          days,
        );

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  getFailedLogins = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const days = Number(req.query.days ?? 30);

      const data =
        await this.getFailedLoginsUseCase.execute(
          days,
        );

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  getSecurityInsights = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data =
        await this.getSecurityInsightsUseCase.execute();

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  getUserGrowth = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const startDate = new Date(
        req.query.startDate as string,
      );

      const endDate = new Date(
        req.query.endDate as string,
      );

      const data =
        await this.getUserGrowthUseCase.execute(
          startDate,
          endDate,
        );

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      next(error);
    }
  };

  getDashboardMetrics = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const data =
        await this.getDashboardMetricsUseCase.execute();

      return res.status(200).json({
        success: true,
        data,
      });
    } catch (error) {
      next(error);
    }
  };
}