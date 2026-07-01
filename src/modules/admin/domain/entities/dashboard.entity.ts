export class Dashboard {
  constructor(
    public readonly totalUsers: number,
    public readonly activeUsers: number,
    public readonly suspendedUsers: number,
    public readonly totalAdmins: number,
    public readonly totalActions: number,
    public readonly systemHealth: "HEALTHY" | "DEGRADED" | "DOWN",
  ) {}

  static create(data: {
    totalUsers: number;
    activeUsers: number;
    suspendedUsers: number;
    totalAdmins: number;
    totalActions: number;
    systemHealth?: "HEALTHY" | "DEGRADED" | "DOWN";
  }) {
    return new Dashboard(
      data.totalUsers,
      data.activeUsers,
      data.suspendedUsers,
      data.totalAdmins,
      data.totalActions,
      data.systemHealth ?? "HEALTHY",
    );
  }
}