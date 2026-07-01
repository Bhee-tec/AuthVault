import { Router } from "express";
import { AuditController } from "../controllers/audit.controller.js";
import { createAuditValidator, getAuditValidator } from "../validators/audit.validator.js";
import { validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";

export const auditRoutes = (controller: AuditController) => {
  const router = Router();

  router.post("/", createAuditValidator, (req: Request, res: Response, next: NextFunction) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json(errors.array());
      next();
    },
    controller.create.bind(controller)
  );

  router.get("/", getAuditValidator, (req: Request, res: Response, next: NextFunction) => {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json(errors.array());
      next();
    },
    controller.get.bind(controller)
  );

  router.get("/export", controller.export.bind(controller));

  return router;
};