import { PrismaClient } from "@prisma/client";

import { AnalyticsRepository } from "../../domain/repositories/analytics.repository.js";

import { DashboardMetricEntity } from "../../domain/entities/dashboard-metric.entity.js";
import { LoginAnalyticsEntity } from "../../domain/entities/login-analytics.entity.js";
import { SecurityMetricEntity } from "../../domain/entities/security-metric.entity.js";
import { UserActivityEntity } from "../../domain/entities/user-activity.entity.js";

import { AnalyticsMapper } from "../mappers/analytics.mapper.js";

export class AnalyticsPrismaRepository
  implements AnalyticsRepository
{
  constructor(
    private readonly prisma: PrismaClient,
  ) {}

  async createLoginAnalytics(
    data: LoginAnalyticsEntity,
  ): Promise<LoginAnalyticsEntity> {
    const analytics =
      await this.prisma.loginAnalytics.create({
        data: {
          userId: data.userId,
          ipAddress: data.ipAddress,
          userAgent: data.userAgent,
          successful: data.successful,
        },
      });

    return AnalyticsMapper.toLoginAnalyticsEntity(
      analytics,
    );
  }

  async createUserActivity(
    data: UserActivityEntity,
  ): Promise<UserActivityEntity> {
    const activity =
      await this.prisma.userActivity.create({
        data: {
          userId: data.userId,
          type: data.type,
          metadata: data.metadata,
        },
      });

    return AnalyticsMapper.toUserActivityEntity(
      activity,
    );
  }

  async createSecurityMetric(
    data: SecurityMetricEntity,
  ): Promise<SecurityMetricEntity> {
    const metric =
      await this.prisma.securityMetric.create({
        data: {
          type: data.type,
          value: data.value,
        },
      });

    return AnalyticsMapper.toSecurityMetricEntity(
      metric,
    );
  }

  async getLoginStats(
    startDate: Date,
    endDate: Date,
  ): Promise<{
    total: number;
    successful: number;
    failed: number;
  }> {
    const total =
      await this.prisma.loginAnalytics.count({
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
        },
      });

    const successful =
      await this.prisma.loginAnalytics.count({
        where: {
          successful: true,
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
        },
      });

    const failed =
      await this.prisma.loginAnalytics.count({
        where: {
          successful: false,
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
        },
      });

    return {
      total,
      successful,
      failed,
    };
  }

  async getActiveUsers(
    days: number,
  ): Promise<number> {
    const startDate = new Date();

    startDate.setDate(
      startDate.getDate() - days,
    );

    const users =
      await this.prisma.userActivity.groupBy({
        by: ["userId"],
        where: {
          createdAt: {
            gte: startDate,
          },
        },
      });

    return users.length;
  }

  async getFailedLogins(
    days: number,
  ): Promise<number> {
    const startDate = new Date();

    startDate.setDate(
      startDate.getDate() - days,
    );

    return this.prisma.loginAnalytics.count({
      where: {
        successful: false,
        createdAt: {
          gte: startDate,
        },
      },
    });
  }

  async getUserGrowth(
    startDate: Date,
    endDate: Date,
  ): Promise<
    {
      date: string;
      count: number;
    }[]
  > {
    const users =
      await this.prisma.user.groupBy({
        by: ["createdAt"],
        where: {
          createdAt: {
            gte: startDate,
            lte: endDate,
          },
        },
        _count: true,
      });

    return users.map((user) => ({
      date: user.createdAt
        .toISOString()
        .split("T")[0],
      count: user._count,
    }));
  }

  async getDashboardMetrics(): Promise<DashboardMetricEntity> {
    const thirtyDaysAgo = new Date();

    thirtyDaysAgo.setDate(
      thirtyDaysAgo.getDate() - 30,
    );

    const [
      totalUsers,
      activeUsers,
      successfulLogins,
      failedLogins,
      newUsers,
    ] = await Promise.all([
      this.prisma.user.count(),

      this.getActiveUsers(30),

      this.prisma.loginAnalytics.count({
        where: {
          successful: true,
        },
      }),

      this.prisma.loginAnalytics.count({
        where: {
          successful: false,
        },
      }),

      this.prisma.user.count({
        where: {
          createdAt: {
            gte: thirtyDaysAgo,
          },
        },
      }),
    ]);

    return AnalyticsMapper.toDashboardMetricEntity(
      {
        totalUsers,
        activeUsers,
        successfulLogins,
        failedLogins,
        newUsers,
      },
    );
  }
}