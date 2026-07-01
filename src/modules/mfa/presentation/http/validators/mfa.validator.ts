import { body } from "express-validator";

export const verifyMfaValidator = [
  body("token").isLength({ min: 6, max: 8 }).isNumeric(),
];