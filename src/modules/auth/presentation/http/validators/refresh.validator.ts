import { body } from "express-validator";

export const refreshValidator = [
  body("refreshToken")
    .notEmpty()
    .withMessage("Refresh token required"),
];