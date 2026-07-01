export class DashboardMetricEntity {
  constructor(
    public readonly totalUsers: number,
    public readonly activeUsers: number,
    public readonly failedLogins: number,
    public readonly successfulLogins: number,
    public readonly newUsers: number,
  ) {}
}