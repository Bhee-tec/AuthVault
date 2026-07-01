import { query, param } from "express-validator";

export const oauthLoginValidator = [
  param("provider").notEmpty()
];

export const oauthCallbackValidator = [
  param("provider").notEmpty(),
  query("code").notEmpty(),
  query("state").notEmpty()
];