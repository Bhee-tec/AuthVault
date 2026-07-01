import { UserRepository } from "../../domain/repositories/user.repository.js";
import { User, UserStatus } from "../../domain/entities/user.entity.js";
import { UserId } from "../../domain/value-objects/user-id.vo.js";
import { Email } from "../../domain/value-objects/email.vo.js";
import {
  UserRole,
  RoleType,
} from "../../domain/value-objects/user-role.vo.js";

export class UserPrismaRepository implements UserRepository {
  constructor(private readonly prisma: any) {}

  async create(user: User): Promise<User> {
    console.log("Repository create()");
    await this.prisma.user.create({
      data: {
        id: user.id.getValue(),
        email: user.email.getValue(),
        name: user.name,
        password: user.password ?? "",
        status: user.status,
      },
    });
    console.log("Repository finished");
    return user;
  }

  async findById(id: UserId): Promise<User | null> {
    const data = await this.prisma.user.findUnique({
      where: {
        id: id.getValue(),
      },
      include: {
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    if (!data) {
      return null;
    }

    return User.create({
      id: UserId.create(data.id),
      email: Email.create(data.email),
      name: data.name,
      password: data.password,
      status: data.status as UserStatus,
      roles: data.roles.map((r: any) =>
        UserRole.create(r.role.name as RoleType),
      ),
    });
  }

  async findByEmail(email: Email): Promise<User | null> {
    const data = await this.prisma.user.findUnique({
      where: {
        email: email.getValue(),
      },
      include: {
        roles: {
          include: {
            role: true,
          },
        },
      },
    });

    if (!data) {
      return null;
    }

    return User.create({
      id: UserId.create(data.id),
      email,
      name: data.name,
      password: data.password,
      status: data.status as UserStatus,
      roles: data.roles.map((r: any) =>
        UserRole.create(r.role.name as RoleType),
      ),
    });
  }

  async update(user: User): Promise<User> {
    await this.prisma.user.update({
      where: {
        id: user.id.getValue(),
      },
      data: {
        email: user.email.getValue(),
        name: user.name,
        status: user.status,
      },
    });

    return user;
  }

  async delete(id: UserId): Promise<void> {
    await this.prisma.user.delete({
      where: {
        id: id.getValue(),
      },
    });
  }

  async assignRole(userId: UserId, role: UserRole): Promise<void> {
    const roleRecord = await this.prisma.role.findUnique({
      where: {
        name: role.getValue(),
      },
    });

    if (!roleRecord) {
      throw new Error(`Role ${role.getValue()} not found`);
    }

    await this.prisma.userRole.upsert({
      where: {
        userId_roleId: {
          userId: userId.getValue(),
          roleId: roleRecord.id,
        },
      },
      create: {
        userId: userId.getValue(),
        roleId: roleRecord.id,
      },
      update: {},
    });
  }
}