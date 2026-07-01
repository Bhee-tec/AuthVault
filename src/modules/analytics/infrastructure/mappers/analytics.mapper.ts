import { DashboardMetricEntity } from "../../domain/entities/dashboard-metric.entity.js";
import { LoginAnalyticsEntity } from "../../domain/entities/login-analytics.entity.js";
import { SecurityMetricEntity } from "../../domain/entities/security-metric.entity.js";
import { UserActivityEntity } from "../../domain/entities/user-activity.entity.js";

export class AnalyticsMapper {
  static toLoginAnalyticsEntity(
    analytics: any,
  ): LoginAnalyticsEntity {
    return new LoginAnalyticsEntity(
      analytics.id,
      analytics.userId,
      analytics.ipAddress,
      analytics.userAgent,
      analytics.successful,
      analytics.createdAt,
    );
  }

  static toUserActivityEntity(
    activity: any,
  ): UserActivityEntity {
    return new UserActivityEntity(
      activity.id,
      activity.userId,
      activity.type,
      activity.metadata ?? {},
      activity.createdAt,
    );
  }

  static toSecurityMetricEntity(
    metric: any,
  ): SecurityMetricEntity {
    return new SecurityMetricEntity(
      metric.id,
      metric.type,
      metric.value,
      metric.createdAt,
    );
  }

  static toDashboardMetricEntity(
    metrics: {
      totalUsers: number;
      activeUsers: number;
      successfulLogins: number;
      failedLogins: number;
      newUsers: number;
    },
  ): DashboardMetricEntity {
    return new DashboardMetricEntity(
      metrics.totalUsers,
      metrics.activeUsers,
      metrics.failedLogins,
      metrics.successfulLogins,
      metrics.newUsers,
    );
  }
}