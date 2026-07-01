export class MfaChallenge {
    constructor(
      public readonly id: string,
      public readonly userId: string,
      public readonly code: string,
      public readonly expiresAt: Date,
      public readonly used: boolean
    ) {}
  
    isExpired(): boolean {
      return this.expiresAt.getTime() < Date.now();
    }
  
    markUsed(): MfaChallenge {
      return new MfaChallenge(
        this.id,
        this.userId,
        this.code,
        this.expiresAt,
        true
      );
    }
  }