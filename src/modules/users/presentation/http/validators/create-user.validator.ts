import { body } from "express-validator";

export const createUserValidator = [
  body("email").isEmail().withMessage("Invalid email"),
  body("name").isString().isLength({ min: 2 }),
  body("password").optional().isString().isLength({ min: 6 }),
];