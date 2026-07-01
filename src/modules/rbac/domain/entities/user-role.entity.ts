export class UserRoleEntity {
    constructor(
      public readonly id: string,
      public userId: string,
      public roleId: string
    ) {}
  }