export class OAuthAccountEntity {
    constructor(
      public readonly id: string,
      public readonly userId: string,
      public readonly provider: string,
      public readonly providerAccountId: string,
      public readonly accessToken?: string,
      public readonly refreshToken?: string,
      public readonly expiresAt?: Date,
      public readonly createdAt?: Date,
      public readonly updatedAt?: Date
    ) {}
  }