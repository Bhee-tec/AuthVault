export type AdminActionType =
  | "SUSPEND_USER"
  | "ACTIVATE_USER"
  | "DELETE_USER"
  | "RESET_MFA"
  | "REVOKE_SESSIONS"
  | "ASSIGN_ROLE"
  | "REVOKE_ROLE";

export class AdminAction {
  constructor(
    public readonly id: string,
    public readonly adminId: string,
    public readonly targetUserId: string,
    public readonly action: AdminActionType,
    public readonly metadata: Record<string, any>,
    public readonly createdAt: Date,
  ) {}

  static create(input: {
    id: string;
    adminId: string;
    targetUserId: string;
    action: AdminActionType;
    metadata?: Record<string, any>;
  }) {
    return new AdminAction(
      input.id,
      input.adminId,
      input.targetUserId,
      input.action,
      input.metadata || {},
      new Date(),
    );
  }
}