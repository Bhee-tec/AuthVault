import { UserRepository } from "../../domain/repositories/user.repository.js";
import { UserId } from "../../domain/value-objects/user-id.vo.js";

export class GetUserUseCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(id: string) {
    return this.userRepository.findById(UserId.create(id));
  }
}