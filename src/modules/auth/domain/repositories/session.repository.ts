import { UserSession } from "../entities/user-session.entity.js";

export interface SessionRepository {
  save(session: UserSession): Promise<void>;
  findById(id: string): Promise<UserSession | null>;
  delete(id: string): Promise<void>;
  deleteByUserId(userId: string): Promise<void>;
}