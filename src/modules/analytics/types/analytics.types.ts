export type LoginAnalyticsPayload = {
    userId: string;
    ipAddress: string;
    userAgent: string;
  };
  
  export type FailedLoginPayload = {
    userId?: string;
    ipAddress: string;
    userAgent: string;
  };
  
  export type UserCreatedPayload = {
    userId: string;
    email: string;
  };
  
  export type SecurityEventPayload = {
    userId: string;
    reason?: string;
    type?: string;
  };
  
  export type AnalyticsJobPayload =
    | {
        type: "track-login";
        data: any;
      }
    | {
        type: "track-activity";
        data: any;
      }
    | {
        type: "track-security";
        data: any;
      };
  
  export interface DashboardMetrics {
    totalUsers: number;
    activeUsers: number;
    successfulLogins: number;
    failedLogins: number;
    newUsers: number;
  }