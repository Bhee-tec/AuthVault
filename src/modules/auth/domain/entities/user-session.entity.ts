export interface UserSession {
    id: string;
    userId: string;
    refreshToken: string;
    expiresAt: Date;
    revoked: boolean;
    createdAt: Date;
  }