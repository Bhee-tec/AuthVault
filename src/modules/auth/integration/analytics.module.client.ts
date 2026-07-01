export class AnalyticsModuleClient {
    constructor(private eventBus: any) {}
  
    async trackAuthEvent(event: string, data: any) {
      await this.eventBus.emit("analytics.track", {
        type: event,
        data,
        service: "auth",
      });
    }
  }