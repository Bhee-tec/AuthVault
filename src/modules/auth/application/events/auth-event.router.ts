import { AnalyticsModuleClient } from "../../integration/analytics.module.client.js";
import { AdminModuleClient } from "../../integration/admin.module.client.js";
import { NotificationModuleClient } from "../../integration/notification.module.client.js";

export class AuthEventRouter {
  constructor(
    private analytics: AnalyticsModuleClient,
    private admin: AdminModuleClient,
    private notification: NotificationModuleClient
  ) {}

  async route(event: string, payload: any) {
    // 📊 Analytics tracking
    await this.analytics.trackAuthEvent(event, payload);

    // 🛡 Admin security logging
    await this.admin.logSecurityEvent(event, payload);

    // 🔔 Notifications (only sensitive events)
    if (event === "LOGIN_SUCCESS") {
      await this.notification.sendSecurityAlert(
        payload.userId,
        "New login detected"
      );
    }

    if (event === "LOGIN_FAILED") {
      await this.notification.sendSecurityAlert(
        payload.userId || "unknown",
        "Failed login attempt detected"
      );
    }
  }
}