import { User } from "../../../users/domain/entities/user.entity.js";

export interface AuthRepository {
  findUserByEmail(email: string): Promise<User | null>;
  findUserById(id: string): Promise<User | null>;
}