import { AuditLog } from "../../domain/entities/audit-log.entity.js";

export class AuditLogger {
  log(event: AuditLog) {
    console.log("[AUDIT]", {
      id: event.id,
      userId: event.userId,
      action: event.action,
      resource: event.resource,
      time: event.createdAt,
    });
  }
}