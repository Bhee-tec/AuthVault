import { PrismaClient } from "@prisma/client";
import { OAuthRepository } from "../../domain/repositories/oauth.repository.js";

const prisma = new PrismaClient();

export class OAuthPrismaRepository implements OAuthRepository {
  createAccount(data: any) {
    return prisma.oAuthAccount.create({ data });
  }

  findAccount(provider: string, providerAccountId: string) {
    return prisma.oAuthAccount.findFirst({
      where: { provider, providerAccountId }
    });
  }

  findAccountsByUser(userId: string) {
    return prisma.oAuthAccount.findMany({
      where: { userId }
    });
  }

  deleteAccount(id: string) {
    return prisma.oAuthAccount.delete({ where: { id } });
  }

  saveState(data: any) {
    return prisma.oAuthState.create({ data });
  }

  findState(state: string) {
    return prisma.oAuthState.findUnique({ where: { state } });
  }

  deleteState(state: string) {
    return prisma.oAuthState.delete({ where: { state } });
  }
}