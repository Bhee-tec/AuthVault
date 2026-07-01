import { PrismaClient } from "@prisma/client";
import { AuthRepository } from "../../domain/repositories/auth.repository.js";
import { UserMapper } from "../mappers/user.mapper.js";

const prisma = new PrismaClient();

export class PrismaAuthRepository implements AuthRepository {
  async findUserByEmail(email: string) {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    return user ? UserMapper.toDomain(user) : null;
  }

  async findUserById(id: string) {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    return user ? UserMapper.toDomain(user) : null;
  }
}