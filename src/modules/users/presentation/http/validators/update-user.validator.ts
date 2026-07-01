import { body } from "express-validator";

export const updateUserValidator = [
  body("email").optional().isEmail(),
  body("name").optional().isString().isLength({ min: 2 }),
];