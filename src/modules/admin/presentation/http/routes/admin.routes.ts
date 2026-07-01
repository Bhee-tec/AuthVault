import { Router } from "express";
import { AdminController } from "../controllers/admin.controller.js";
import { adminMiddleware } from "../middleware/admin.middleware.js";
import { suspendUserValidator, roleValidator } from "../validators/admin.validator.js";

export const adminRoutes = Router();
const controller = new AdminController();

adminRoutes.use(adminMiddleware);

adminRoutes.get("/dashboard", controller.getDashboard);

adminRoutes.post("/suspend", suspendUserValidator, controller.suspendUser);
adminRoutes.post("/activate", controller.activateUser);
adminRoutes.delete("/user", controller.deleteUser);
adminRoutes.post("/reset-mfa", controller.resetMfa);
adminRoutes.post("/revoke-sessions", controller.revokeSessions);

adminRoutes.post("/assign-role", roleValidator, controller.assignRole);
adminRoutes.post("/revoke-role", roleValidator, controller.revokeRole);

adminRoutes.get("/audit", controller.getAuditLogs);