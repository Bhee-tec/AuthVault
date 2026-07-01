import { body } from "express-validator";

export const loginValidator = [
  body("email").isEmail().withMessage("Valid email required"),
  body("password").isLength({ min: 6 }).withMessage("Password too short"),
];