export class LoginAnalyticsEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly ipAddress: string,
    public readonly userAgent: string,
    public readonly successful: boolean,
    public readonly createdAt: Date,
  ) {}
}