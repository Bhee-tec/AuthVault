import { User } from "../entities/user.entity.js";
import { UserId } from "../value-objects/user-id.vo.js";
import { Email } from "../value-objects/email.vo.js";
import { UserRole } from "../value-objects/user-role.vo.js";

export interface UserRepository {
  create(user: User): Promise<User>;
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  update(user: User): Promise<User>;
  delete(id: UserId): Promise<void>;

  assignRole(userId: UserId, role: UserRole): Promise<void>;
}