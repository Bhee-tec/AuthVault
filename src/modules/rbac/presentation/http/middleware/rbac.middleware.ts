import { Request, Response, NextFunction } from "express";
import { RbacPrismaRepository } from "../../../infrastructure/repositories/rbac.prisma.repository.js";

const repo = new RbacPrismaRepository();

export const requirePermission = (permission: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = (req as any).user?.id;

      const allowed = await repo.hasPermission(userId, permission);

      if (!allowed) {
        return res.status(403).json({ message: "Forbidden" });
      }

      next();
    } catch {
      return res.status(500).json({ message: "RBAC error" });
    }
  };
};