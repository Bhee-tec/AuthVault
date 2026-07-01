export class OAuthStateEntity {
    constructor(
      public readonly id: string,
      public readonly state: string,
      public readonly provider: string,
      public readonly expiresAt: Date,
      public readonly createdAt?: Date
    ) {}
  }