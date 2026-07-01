import { UserSession } from "../entities/user-session.entity.js";

export interface SessionService {
  createSession(data: Omit<UserSession, "id" | "createdAt">): Promise<UserSession>;
  getSession(sessionId: string): Promise<UserSession | null>;
  revokeSession(sessionId: string): Promise<void>;
  revokeAllUserSessions(userId: string): Promise<void>;
}