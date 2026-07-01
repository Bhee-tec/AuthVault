import { PrismaClient } from "@prisma/client";
import { EventEmitter } from "events";

import { AnalyticsPrismaRepository } from "./infrastructure/repositories/analytics.prisma.repository.js";
import { AnalyticsService } from "./domain/services/analytics.service.js";

import { GetLoginStatsUseCase } from "./application/use-cases/get-login-stats.use-case.js";
import { GetActiveUsersUseCase } from "./application/use-cases/get-active-users.use-case.js";
import { GetFailedLoginsUseCase } from "./application/use-cases/get-failed-logins.use-case.js";
import { GetSecurityInsightsUseCase } from "./application/use-cases/get-security-insights.use-case.js";
import { GetUserGrowthUseCase } from "./application/use-cases/get-user-growth.use-case.js";
import { GetDashboardMetricsUseCase } from "./application/use-cases/get-dashboard-metrics.use-case.js";

import { AnalyticsController } from "./presentation/http/controllers/analytics.controller.js";
import { analyticsRoutes } from "./presentation/http/routes/analytics.routes.js";

import { LoginEventListener } from "./events/login-event.listener.js";
import { RegistrationEventListener } from "./events/registration-event.listener.js";
import { SecurityEventListener } from "./events/security-event.listener.js";

import { analyticsWorker } from "./jobs/analytics.worker.js";

export const createAnalyticsModule = (
  prisma: PrismaClient,
  eventBus: EventEmitter,
) => {
  // Repository
  const repository =
    new AnalyticsPrismaRepository(prisma);

  // Service
  const service = new AnalyticsService(repository);

  // Use Cases
  const getLoginStatsUseCase =
    new GetLoginStatsUseCase(repository);

  const getActiveUsersUseCase =
    new GetActiveUsersUseCase(repository);

  const getFailedLoginsUseCase =
    new GetFailedLoginsUseCase(repository);

  const getSecurityInsightsUseCase =
    new GetSecurityInsightsUseCase(repository);

  const getUserGrowthUseCase =
    new GetUserGrowthUseCase(repository);

  const getDashboardMetricsUseCase =
    new GetDashboardMetricsUseCase(repository);

  // Controller
  const controller = new AnalyticsController(
    getLoginStatsUseCase,
    getActiveUsersUseCase,
    getFailedLoginsUseCase,
    getSecurityInsightsUseCase,
    getUserGrowthUseCase,
    getDashboardMetricsUseCase,
  );

  // Routes
  const routes = analyticsRoutes(controller);

  // Event Listeners
  const loginListener =
    new LoginEventListener(prisma, eventBus);

  const registrationListener =
    new RegistrationEventListener(prisma, eventBus);

  const securityListener =
    new SecurityEventListener(prisma, eventBus);

  loginListener.register();
  registrationListener.register();
  securityListener.register();

  return {
    service,
    controller,
    routes,
    worker: analyticsWorker,
  };
};