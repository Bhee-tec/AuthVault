import { body, query } from "express-validator";

export const createAuditValidator = [
  body("userId").isString(),
  body("action").isString(),
  body("resource").isString(),
  body("metadata").optional().isObject(),
];

export const getAuditValidator = [
  query("userId").optional().isString(),
  query("limit").optional().isNumeric(),
  query("offset").optional().isNumeric(),
];