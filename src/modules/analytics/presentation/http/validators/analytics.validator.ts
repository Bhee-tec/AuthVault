import { query } from "express-validator";

export const loginStatsValidator = [
  query("startDate")
    .notEmpty()
    .withMessage("startDate is required")
    .isISO8601()
    .withMessage("Invalid startDate"),

  query("endDate")
    .notEmpty()
    .withMessage("endDate is required")
    .isISO8601()
    .withMessage("Invalid endDate"),
];

export const activeUsersValidator = [
  query("days")
    .optional()
    .isInt({ min: 1, max: 365 })
    .withMessage("days must be between 1 and 365"),
];

export const failedLoginsValidator = [
  query("days")
    .optional()
    .isInt({ min: 1, max: 365 })
    .withMessage("days must be between 1 and 365"),
];

export const userGrowthValidator = [
  query("startDate")
    .notEmpty()
    .withMessage("startDate is required")
    .isISO8601(),

  query("endDate")
    .notEmpty()
    .withMessage("endDate is required")
    .isISO8601(),
];