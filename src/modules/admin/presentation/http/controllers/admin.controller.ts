import { Request, Response } from "express";
import { AdminPrismaRepository } from "../../../infrastructure/repositories/admin.prisma.repository.js";
import { AdminService } from "../../../domain/services/admin.service.js";

import { GetDashboardUseCase } from "../../../application/use-cases/get-dashboard.use-case.js";
import { SuspendUserUseCase } from "../../../application/use-cases/suspend-user.use-case.js";
import { ActivateUserUseCase } from "../../../application/use-cases/activate-user.use-case.js";
import { DeleteUserUseCase } from "../../../application/use-cases/delete-user.use-case.js";
import { ResetUserMfaUseCase } from "../../../application/use-cases/reset-user-mfa.use-case.js";
import { RevokeUserSessionsUseCase } from "../../../application/use-cases/revoke-user-sessions.use-case.js";
import { AssignRoleUseCase } from "../../../application/use-cases/assign-role.use-case.js";
import { RevokeRoleUseCase } from "../../../application/use-cases/revoke-role.use-case.js";
import { ViewAuditLogsUseCase } from "../../../application/use-cases/view-audit-logs.use-case.js";

// -----------------------------
// SAFE TYPE EXTENSION (LOCAL FIX)
// -----------------------------

type AuthRequest = Request & {
  user?: {
    id: string;
    role: string;
    email?: string;
  };
};

const repo = new AdminPrismaRepository();
const service = new AdminService(repo);

export class AdminController {
  getDashboard = async (_: Request, res: Response) => {
    const uc = new GetDashboardUseCase(service);
    const result = await uc.execute();
    res.json(result);
  };

  suspendUser = async (req: AuthRequest, res: Response) => {
    const uc = new SuspendUserUseCase(service);

    await uc.execute(req.user!.id, req.body);

    res.json({ success: true });
  };

  activateUser = async (req: AuthRequest, res: Response) => {
    const uc = new ActivateUserUseCase(service);

    await uc.execute(req.user!.id, req.body);

    res.json({ success: true });
  };

  deleteUser = async (req: AuthRequest, res: Response) => {
    const uc = new DeleteUserUseCase(service);

    await uc.execute(req.user!.id, req.body);

    res.json({ success: true });
  };

  resetMfa = async (req: AuthRequest, res: Response) => {
    const uc = new ResetUserMfaUseCase(service);

    await uc.execute(req.user!.id, req.body.userId);

    res.json({ success: true });
  };

  revokeSessions = async (req: AuthRequest, res: Response) => {
    const uc = new RevokeUserSessionsUseCase(service);

    await uc.execute(req.user!.id, req.body.userId);

    res.json({ success: true });
  };

  assignRole = async (req: AuthRequest, res: Response) => {
    const uc = new AssignRoleUseCase(service);

    await uc.execute(req.user!.id, req.body);

    res.json({ success: true });
  };

  revokeRole = async (req: AuthRequest, res: Response) => {
    const uc = new RevokeRoleUseCase(service);

    await uc.execute(req.user!.id, req.body);

    res.json({ success: true });
  };

  getAuditLogs = async (req: Request, res: Response) => {
    const uc = new ViewAuditLogsUseCase(repo);

    const limit = Number(req.query.limit ?? 50);
    const offset = Number(req.query.offset ?? 0);

    const logs = await uc.execute(limit, offset);

    res.json(logs);
  };
}