export interface RefreshToken {
  id: string;
  userId: string;
  token: string;
  revoked: boolean;
  createdAt: Date;
  expiresAt: Date;
}