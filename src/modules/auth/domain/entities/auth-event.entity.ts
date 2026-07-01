export interface AuthEvent {
    id: string;
    type:
      | "LOGIN_SUCCESS"
      | "LOGIN_FAILED"
      | "LOGOUT"
      | "TOKEN_REFRESH"
      | "SESSION_CREATED"
      | "SESSION_REVOKED";
  
    userId?: string;
    metadata?: Record<string, any>;
    createdAt: Date;
  }