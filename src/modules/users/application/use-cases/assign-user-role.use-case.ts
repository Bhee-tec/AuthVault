import { UserRepository } from "../../domain/repositories/user.repository.js";
import { UserRole, RoleType } from "../../domain/value-objects/user-role.vo.js";

export class AssignUserRoleUseCase {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly eventEmitter: any
  ) {}

  async execute(userId: string, role: RoleType) {
    const user = await this.userRepository.findById({
      getValue: () => userId,
    } as any);

    if (!user) throw new Error("User not found");

    const userRole = UserRole.create(role);

    await this.userRepository.assignRole(
      { getValue: () => userId } as any,
      userRole
    );

    this.eventEmitter.emit("user.role.assigned", {
      userId,
      role,
    });

    return true;
  }
}