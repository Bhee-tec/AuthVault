import { Router } from "express";
import { validationResult } from "express-validator";

export const notificationRoutes = (controller: any) => {
  const router = Router();

  router.post("/", (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json(errors.array());
    next();
  }, (req, res) => controller.send(req, res));

  return router;
};