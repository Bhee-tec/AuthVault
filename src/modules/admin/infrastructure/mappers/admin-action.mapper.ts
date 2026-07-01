import { AdminAction } from "../../domain/entities/admin-action.entity.js";
import { AdminAction as PrismaAdminAction } from "@prisma/client";
import { Mapper } from "./prisma.mapper.js";

export class AdminActionMapper
  implements Mapper<PrismaAdminAction, AdminAction>
{
  toDomain(raw: PrismaAdminAction): AdminAction {
    return new AdminAction(
      raw.id,
      raw.adminId,
      raw.targetUserId,
      raw.action as any,
      raw.metadata as Record<string, any>,
      raw.createdAt,
    );
  }

  toDomainList(raws: PrismaAdminAction[]): AdminAction[] {
    return raws.map((r) => this.toDomain(r));
  }
}