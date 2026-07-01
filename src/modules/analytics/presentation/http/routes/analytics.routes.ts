import { Router } from "express";
import { validationResult } from "express-validator";

import { AnalyticsController } from "../controllers/analytics.controller.js";

import {
  loginStatsValidator,
  activeUsersValidator,
  failedLoginsValidator,
  userGrowthValidator,
} from "../validators/analytics.validator.js";

export const analyticsRoutes = (
  controller: AnalyticsController,
) => {
  const router = Router();

  const validate = (
    req: any,
    res: any,
    next: any,
  ) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  };

  router.get(
    "/dashboard",
    controller.getDashboardMetrics,
  );

  router.get(
    "/login-stats",
    loginStatsValidator,
    validate,
    controller.getLoginStats,
  );

  router.get(
    "/active-users",
    activeUsersValidator,
    validate,
    controller.getActiveUsers,
  );

  router.get(
    "/failed-logins",
    failedLoginsValidator,
    validate,
    controller.getFailedLogins,
  );

  router.get(
    "/security-insights",
    controller.getSecurityInsights,
  );

  router.get(
    "/user-growth",
    userGrowthValidator,
    validate,
    controller.getUserGrowth,
  );

  return router;
};