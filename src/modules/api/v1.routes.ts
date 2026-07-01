import { Router } from "express";
import { prisma } from "../../shared/database/prisma.client.js";

// MODULES
import { createUserModule } from "../users/index.js";

// Existing modules
import { authRoutes } from "../auth/presentation/routes/auth.routes.js";
import { rbacRoutes } from "../rbac/presentation/http/routes/rbac.routes.js";
import { mfaRoutes } from "../mfa/presentation/http/routes/mfa.routes.js";
import { oauthRoutes } from "../oauth/presentation/http/routes/oauth.routes.js";
import { auditRoutes } from "../audit/presentation/http/routes/audit.routes.js";
import { analyticsRoutes } from "../analytics/presentation/http/routes/analytics.routes.js";
import { adminRoutes } from "../admin/presentation/http/routes/admin.routes.js";
import { notificationRoutes } from "../notifications/presentation/http/routes/notification.routes.js";

const router = Router();

// ==============================
// Initialize User Module
// ==============================

const userModule = createUserModule(prisma);

// ==============================
// Routes
// ==============================

router.use("/auth", authRoutes);

router.use("/users", userModule.routes);

router.use("/rbac", rbacRoutes);

router.use("/mfa", mfaRoutes);

router.use("/oauth", oauthRoutes);

router.use("/audit", auditRoutes);

router.use("/analytics", analyticsRoutes);

router.use("/admin", adminRoutes);

router.use("/notifications", notificationRoutes);

export { router as v1Routes };