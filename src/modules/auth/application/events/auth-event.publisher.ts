import { AuthEventType } from "./auth-event.types.js";

export class AuthEventPublisher {
  constructor(private eventBus: any) {}

  async publish(
    type: AuthEventType,
    payload: Record<string, any>
  ) {
    await this.eventBus.emit("auth.event", {
      type,
      payload,
      timestamp: Date.now(),
    });
  }
}