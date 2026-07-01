import { RefreshToken } from "../../domain/entities/refresh-token.entity.js";

export class SessionMapper {
  static toDomain(raw: any): RefreshToken {
    return {
      id: raw.id,
      userId: raw.userId,
      token: raw.refreshToken, // 🔥 FIX HERE
      expiresAt: raw.expiresAt,
      revoked: raw.revoked,
      createdAt: raw.createdAt,
    };
  }
}