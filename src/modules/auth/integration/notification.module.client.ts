export class NotificationModuleClient {
    constructor(private eventBus: any) {}
  
    async sendSecurityAlert(userId: string, message: string) {
      await this.eventBus.emit("notification.send", {
        userId,
        message,
        type: "security",
      });
    }
  }