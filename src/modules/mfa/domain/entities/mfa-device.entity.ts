export type MfaType = "TOTP";

export class MfaDevice {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly secret: string,
    public readonly type: MfaType,
    public readonly isVerified: boolean,
    public readonly createdAt: Date
  ) {}

  static create(params: {
    id: string;
    userId: string;
    secret: string;
  }) {
    return new MfaDevice(
      params.id,
      params.userId,
      params.secret,
      "TOTP",
      false,
      new Date()
    );
  }

  verify() {
    return new MfaDevice(
      this.id,
      this.userId,
      this.secret,
      this.type,
      true,
      this.createdAt
    );
  }
}