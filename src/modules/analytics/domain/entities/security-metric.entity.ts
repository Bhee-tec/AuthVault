export class SecurityMetricEntity {
  constructor(
    public readonly id: string,
    public readonly type: string,
    public readonly value: number,
    public readonly createdAt: Date,
  ) {}
}