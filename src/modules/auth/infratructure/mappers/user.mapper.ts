import { User } from "../../../users/domain/entities/user.entity.js";

export class UserMapper {
  static toDomain(raw: any): User {
    return new User(
      raw.id,
      raw.email,
      raw.password,
      raw.status,
      raw.mfaEnabled,
      raw.mfaSecret,
      raw.phone,
      raw.deviceToken,
      raw.isSuspended,
      raw.suspendedAt,
      raw.suspendedBy,
      raw.suspensionReason,
      raw.createdAt,
      raw.updatedAt
    );
  }
}