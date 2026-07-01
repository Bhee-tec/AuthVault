import { PrismaClient } from "@prisma/client";
import { RbacRepository } from "../../domain/repositories/rbac.repository.js";
import { RoleEntity } from "../../domain/entities/role.entity.js";

const prisma = new PrismaClient();

export class RbacPrismaRepository implements RbacRepository {

  async createRole(role: RoleEntity, permissionIds: string[]) {
    const created = await prisma.role.create({
      data: {
        id: role.id,
        name: role.name,
        description: role.description,
        permissions: {
          connect: permissionIds.map((id) => ({ id }))
        }
      },
      include: {
        permissions: true
      }
    });

    return new RoleEntity(
      created.id,
      created.name,
      created.description
    );
  }

  async findRoleByName(name: string) {
    const role = await prisma.role.findUnique({
      where: { name }
    });

    if (!role) return null;

    return new RoleEntity(
      role.id,
      role.name,
      role.description
    );
  }

  async assignRole(userId: string, roleId: string) {
    await prisma.userRole.create({
      data: {
        userId,
        roleId
      }
    });
  }

  async revokeRole(userId: string, roleId: string) {
    await prisma.userRole.deleteMany({
      where: {
        userId,
        roleId
      }
    });
  }

  async hasPermission(userId: string, permission: string) {
    const count = await prisma.userRole.count({
      where: {
        userId,
        role: {
          permissions: {
            some: {
              permission: {
                name: permission
              }
            }
          }
        }
      }
    });
  
    return count > 0;
  }

  async getUserRoles(userId: string) {
    const roles = await prisma.userRole.findMany({
      where: { userId },
      include: { role: true }
    });

    return roles.map((r) =>
      new RoleEntity(
        r.role.id,
        r.role.name,
        r.role.description
      )
    );
  }
}