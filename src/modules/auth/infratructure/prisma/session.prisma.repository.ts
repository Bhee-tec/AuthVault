import { PrismaClient } from "@prisma/client";
import { SessionRepository } from "../../domain/repositories/session.repository.js";
import { UserSession } from "../../domain/entities/user-session.entity.js";

const prisma = new PrismaClient();

export class PrismaSessionRepository implements SessionRepository {
  async save(session: UserSession) {
    await prisma.session.create({
      data: session,
    });
  }

  async findById(id: string): Promise<UserSession | null> {
    return prisma.session.findUnique({
      where: { id },
    });
  }

  async delete(id: string) {
    await prisma.session.delete({
      where: { id },
    });
  }

  async deleteByUserId(userId: string) {
    await prisma.session.deleteMany({
      where: { userId },
    });
  }
}