import { SessionStore } from "../../infratructure/redis/session.store.js";
import { AuthEventPublisher } from "../events/auth-event.publisher.js";

export class LogoutUseCase {
  constructor(
    private sessionStore: SessionStore,
    private eventPublisher: AuthEventPublisher
  ) {}

  async execute(sessionId: string, userId: string) {
    await this.sessionStore.delete(sessionId);

    await this.eventPublisher.publish("LOGOUT", {
      userId,
      sessionId,
    });

    return { success: true };
  }
}