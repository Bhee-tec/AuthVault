import { UserRepository } from "../../domain/repositories/user.repository.js";
import { Email } from "../../domain/value-objects/email.vo.js";
import { UserUpdatedEvent } from "../../domain/events/user-updated.event.js";

export class UpdateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly eventEmitter: any
  ) {}

  async execute(user: any, dto: any) {
    if (dto.email) {
      user.email = Email.create(dto.email);
    }

    if (dto.name) {
      user.name = dto.name;
    }

    const updated = await this.userRepository.update(user);

    this.eventEmitter.emit(
      "user.updated",
      new UserUpdatedEvent(updated.id.getValue())
    );

    return updated;
  }
}