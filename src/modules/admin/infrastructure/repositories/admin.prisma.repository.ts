import { PrismaClient } from "@prisma/client";
import { AdminRepository } from "../../domain/repositories/admin.repository.js";
import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { Dashboard } from "../../domain/entities/dashboard.entity.js";
import { AdminActionMapper } from "../mappers/admin-action.mapper.js";
import { DashboardMapper } from "../mappers/dashboard.mapper.js";

const prisma = new PrismaClient();

const adminActionMapper = new AdminActionMapper();

export class AdminPrismaRepository implements AdminRepository {
  // -----------------------------
  // USER MANAGEMENT
  // -----------------------------

  async suspendUser(userId: string, reason?: string) {
    await prisma.user.update({
      where: { id: userId },
      data: { status: "SUSPENDED", suspensionReason: reason },
    });
  }

  async activateUser(userId: string) {
    await prisma.user.update({
      where: { id: userId },
      data: { status: "ACTIVE" },
    });
  }

  async deleteUser(userId: string) {
    await prisma.$transaction([
      prisma.session.deleteMany({ where: { userId } }),
      prisma.userRole.deleteMany({ where: { userId } }),
      prisma.user.delete({ where: { id: userId } }),
    ]);
  }

  async resetUserMfa(userId: string) {
    await prisma.user.update({
      where: { id: userId },
      data: { mfaEnabled: false, mfaSecret: null },
    });
  }

  async revokeUserSessions(userId: string) {
    await prisma.session.deleteMany({ where: { userId } });
  }

  // -----------------------------
  // ROLE MANAGEMENT
  // -----------------------------

  async assignRole(userId: string, roleId: string) {
    await prisma.userRole.upsert({
      where: { userId_roleId: { userId, roleId } },
      update: {},
      create: { userId, roleId },
    });
  }

  async revokeRole(userId: string, roleId: string) {
    await prisma.userRole.deleteMany({
      where: { userId, roleId },
    });
  }

  // -----------------------------
  // AUDIT LOGGING
  // -----------------------------

  async createAction(action: AdminAction) {
    await prisma.adminAction.create({
      data: {
        id: action.id,
        adminId: action.adminId,
        targetUserId: action.targetUserId,
        action: action.action,
        metadata: action.metadata,
        createdAt: action.createdAt,
      },
    });
  }

  async getAuditLogs(limit: number, offset: number): Promise<AdminAction[]> {
    const logs = await prisma.adminAction.findMany({
      take: limit,
      skip: offset,
      orderBy: { createdAt: "desc" },
    });

    return adminActionMapper.toDomainList(logs);
  }

  // -----------------------------
  // DASHBOARD
  // -----------------------------

  async getDashboard(): Promise<Dashboard> {
    const [totalUsers, activeUsers, suspendedUsers, totalAdmins, totalActions] =
      await Promise.all([
        prisma.user.count(),
        prisma.user.count({ where: { status: "ACTIVE" } }),
        prisma.user.count({ where: { status: "SUSPENDED" } }),

        prisma.userRole.count({
          where: { role: { name: "ADMIN" } },
        }),

        prisma.adminAction.count(),
      ]);

    return DashboardMapper.toDomain({
      totalUsers,
      activeUsers,
      suspendedUsers,
      totalAdmins,
      totalActions,
    });
  }
}