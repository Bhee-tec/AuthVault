export type AuditAction =
  | "LOGIN"
  | "LOGOUT"
  | "CREATE"
  | "UPDATE"
  | "DELETE"
  | "ACCESS"
  | "EXPORT";

export class AuditLog {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly action: AuditAction,
    public readonly resource: string,
    public readonly metadata: Record<string, any>,
    public readonly ipAddress: string,
    public readonly userAgent: string,
    public readonly createdAt: Date
  ) {}

  static create(params: Omit<AuditLog, "id" | "createdAt">) {
    return new AuditLog(
      crypto.randomUUID(),
      params.userId,
      params.action,
      params.resource,
      params.metadata,
      params.ipAddress,
      params.userAgent,
      new Date()
    );
  }
}