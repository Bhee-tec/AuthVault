import { UserRepository } from "../../domain/repositories/user.repository.js";
import { Email } from "../../domain/value-objects/email.vo.js";
import { UserId } from "../../domain/value-objects/user-id.vo.js";
import {
  UserRole,
  RoleType,
} from "../../domain/value-objects/user-role.vo.js";

import {
  User,
  UserStatus,
} from "../../domain/entities/user.entity.js";

import { CreateUserDTO } from "../dto/create-user.dto.js";
import { UserCreatedEvent } from "../../domain/events/user-created.event.js";

export class CreateUserUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly eventEmitter: any,
  ) {}

  async execute(dto: CreateUserDTO): Promise<User> {
    console.log("Use case started");
    const email = Email.create(dto.email);
    console.log("Checking email...");
    const existing = await this.userRepository.findByEmail(email);
    console.log("Email checked");
    if (existing) {
      throw new Error("User already exists");
    }
    console.log("Creating user...");
    const user = User.create({
      id: UserId.create(),
      email,
      name: dto.name,
      password: dto.password,
      roles: [UserRole.create(RoleType.USER)],
      status: UserStatus.ACTIVE,
    });
    const saved = await this.userRepository.create(user);
    console.log("User created");
    console.log("Assign role...");
    // Assign the default USER role in the RBAC tables
    await this.userRepository.assignRole(
      saved.id,
      UserRole.create(RoleType.USER),
    );
    console.log("Role assigned");
    console.log("Emit...");
    // Emit domain event
    this.eventEmitter.emit(
      "user.created",
      new UserCreatedEvent(
        saved.id.getValue(),
        saved.email.getValue(),
      ),
    );
    console.log("Done");

    return saved;
  }
}