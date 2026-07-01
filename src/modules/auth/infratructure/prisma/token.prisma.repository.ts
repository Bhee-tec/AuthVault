import { PrismaClient } from "@prisma/client";
import { TokenRepository } from "../../domain/repositories/token.repository.js";
import { SessionMapper } from "../mappers/session.mapper.js";

const prisma = new PrismaClient();

export class PrismaTokenRepository implements TokenRepository {
  async save(token: any): Promise<void> {
    await prisma.session.create({
      data: {
        userId: token.userId,
        refreshToken: token.token,
        expiresAt: token.expiresAt,
        revoked: token.revoked,
      },
    });
  }

  async findByToken(token: string) {
    const session = await prisma.session.findUnique({
      where: { refreshToken: token },
    });

    return session ? SessionMapper.toDomain(session) : null;
  }

  async revoke(token: string): Promise<void> {
    await prisma.session.update({
      where: { refreshToken: token },
      data: { revoked: true },
    });
  }
}