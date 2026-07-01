import { Router } from "express";
import { MfaController } from "../controllers/mfa.controller.js";
import { verifyMfaValidator } from "../validators/mfa.validator.js";

export const mfaRoutes = (controller: MfaController) => {
  const router = Router();

  router.post("/enable", controller.enable);
  router.post("/verify", verifyMfaValidator, controller.verify);
  router.post("/disable", controller.disable);

  return router;
};