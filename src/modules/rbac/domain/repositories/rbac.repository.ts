import { RoleEntity } from "../entities/role.entity.js";

export interface RbacRepository {
  createRole(role: RoleEntity, permissions: string[]): Promise<RoleEntity>;

  findRoleByName(name: string): Promise<RoleEntity | null>;

  assignRole(userId: string, roleId: string): Promise<void>;

  revokeRole(userId: string, roleId: string): Promise<void>;

  hasPermission(userId: string, permission: string): Promise<boolean>;

  getUserRoles(userId: string): Promise<RoleEntity[]>;
}