import { AuditAction } from "../entities/audit-log.entity.js";

export interface AuditEventPayload {
  userId: string;
  action: AuditAction;
  resource: string;
  metadata?: Record<string, any>;
  ipAddress: string;
  userAgent: string;
}

export class AuditEvent {
  constructor(public readonly payload: AuditEventPayload) {}
}