import { PrismaClient } from "@prisma/client";
import { AuditRepository } from "../../domain/repositories/audit.repository.js";
import { AuditLog } from "../../domain/entities/audit-log.entity.js";

export class AuditPrismaRepository implements AuditRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async create(log: AuditLog): Promise<void> {
    await this.prisma.auditLog.create({
      data: {
        id: log.id,
        userId: log.userId,
        action: log.action,
        resource: log.resource,
        metadata: log.metadata,
        ipAddress: log.ipAddress,
        userAgent: log.userAgent,
        createdAt: log.createdAt,
      },
    });
  }

  async findByUser(userId: string, limit = 50, offset = 0) {
    const logs = await this.prisma.auditLog.findMany({
      where: { userId },
      take: limit,
      skip: offset,
      orderBy: { createdAt: "desc" },
    });

    return logs.map(this.toDomain);
  }

  async findAll(limit = 50, offset = 0) {
    const logs = await this.prisma.auditLog.findMany({
      take: limit,
      skip: offset,
      orderBy: { createdAt: "desc" },
    });

    return logs.map(this.toDomain);
  }

  async exportAll() {
    const logs = await this.prisma.auditLog.findMany();
    return logs.map(this.toDomain);
  }

  private toDomain(log: any): AuditLog {
    return new AuditLog(
      log.id,
      log.userId,
      log.action,
      log.resource,
      log.metadata,
      log.ipAddress,
      log.userAgent,
      log.createdAt
    );
  }
}