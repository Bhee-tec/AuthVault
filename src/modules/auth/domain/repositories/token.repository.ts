import { RefreshToken } from "../entities/refresh-token.entity.js";

export interface TokenRepository {
  save(token: RefreshToken): Promise<void>;
  findByToken(token: string): Promise<RefreshToken | null>;
  revoke(token: string): Promise<void>;
}