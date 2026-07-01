import { Router, Request, Response, NextFunction } from "express";

import { loginValidator } from "../http/validators/login.validator.js";
import { refreshValidator } from "../http/validators/refresh.validator.js";

import { AuthController } from "../http/conrollers/auth.controller.js";
import { authMiddleware } from "../http/middleware/auth.middleware.js";

export function authRoutes(controller: AuthController) {
  const router = Router();

  router.post(
    "/login",
    loginValidator,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await controller.login(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.post(
    "/refresh",
    refreshValidator,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await controller.refresh(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  router.post(
    "/logout",
    authMiddleware,
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await controller.logout(req, res);
      } catch (err) {
        next(err);
      }
    }
  );

  return router;
}