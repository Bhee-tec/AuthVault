import { User } from "../../domain/entities/user.entity.js";

export class UserMapper {
  static toDTO(user: User) {
    return {
      id: user.id.getValue(),
      email: user.email.getValue(),
      name: user.name,
      roles: user.roles.map(r => r.getValue()),
      isActive: user.isActive,
      createdAt: user["props"].createdAt,
      updatedAt: user["props"].updatedAt,
    };
  }
}