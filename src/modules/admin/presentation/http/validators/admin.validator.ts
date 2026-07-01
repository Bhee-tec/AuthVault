import { body } from "express-validator";

export const suspendUserValidator = [
  body("userId").isString(),
  body("reason").optional().isString(),
];

export const roleValidator = [
  body("userId").isString(),
  body("role").isString(),
];