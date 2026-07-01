export type AnalyticsJob =
  | {
      name: "track-login";
      data: {
        userId: string;
        ipAddress: string;
        userAgent: string;
        successful: boolean;
      };
    }
  | {
      name: "track-activity";
      data: {
        userId: string;
        type: string;
        metadata?: any;
      };
    }
  | {
      name: "track-security";
      data: {
        type: string;
        value: number;
      };
    };