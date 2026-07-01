import { body } from "express-validator";

export const sendNotificationValidator = [
  body("userId")
  .isString()
  .notEmpty()
  .withMessage("userId is required"),
  body("type")
  .isIn(["EMAIL", "SMS", "PUSH", "SECURITY_ALERT"])
  .withMessage("type must be EMAIL, SMS, PUSH OR SECURITY_ALERT"),
  body("title")
  .isString()
  .notEmpty()
  .withMessage("title is required"),
  body("message")
  .isString()
  .notEmpty()
  .withMessage("message is required"),
];