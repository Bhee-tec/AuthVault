import { DashboardMetricEntity } from "../entities/dashboard-metric.entity.js";
import { LoginAnalyticsEntity } from "../entities/login-analytics.entity.js";
import { SecurityMetricEntity } from "../entities/security-metric.entity.js";
import { UserActivityEntity } from "../entities/user-activity.entity.js";

export interface AnalyticsRepository {
  createLoginAnalytics(
    data: LoginAnalyticsEntity,
  ): Promise<LoginAnalyticsEntity>;

  createUserActivity(
    data: UserActivityEntity,
  ): Promise<UserActivityEntity>;

  createSecurityMetric(
    data: SecurityMetricEntity,
  ): Promise<SecurityMetricEntity>;

  getLoginStats(
    startDate: Date,
    endDate: Date,
  ): Promise<{
    total: number;
    successful: number;
    failed: number;
  }>;

  getActiveUsers(days: number): Promise<number>;

  getFailedLogins(days: number): Promise<number>;

  getUserGrowth(
    startDate: Date,
    endDate: Date,
  ): Promise<
    {
      date: string;
      count: number;
    }[]
  >;

  getDashboardMetrics(): Promise<DashboardMetricEntity>;
}