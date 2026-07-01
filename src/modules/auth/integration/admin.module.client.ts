export class AdminModuleClient {
    constructor(private eventBus: any) {}
  
    async logSecurityEvent(event: string, payload: any) {
      await this.eventBus.emit("admin.security.log", {
        event,
        payload,
        severity:
          event === "LOGIN_FAILED" ? "high" : "medium",
      });
    }
  }